// [2026-09-14] 캐시 세대 표식. clearCache_()마다 바뀐다. (LOBBY_<gen>, BOARD_<gen>_<boardId>)
const CACHE_GEN_KEY = "DASHBOARD_DATA_GEN";
const BOARD_DATA_GEN_PREFIX = "BOARD_DATA_GEN_";
const BOARD_CACHE_CHUNK_CHARS = 28000;
// [v1.19.3] 8 → 48조각(약 134만 자). 한 학기 쌓인 큰 프로젝트도 기억본을 쓴다. 한 조각 28000자 ≤ 약 84KB(한글 3바이트)로 캐시 한 칸(100KB) 안.
const BOARD_CACHE_MAX_CHUNKS = 48;
const BOARD_CACHE_CHUNK_MANIFEST_PREFIX = "__CHUNKS__:";
// [2026-11-28] 스키마 정리를 요청마다 돌리지 않기 위한 버전 표식.
// 스키마(시트 구조, standardKeys)를 바꿀 때마다 이 값을 올릴 것.
const SCHEMA_VERSION = "2026-12-24-join-link";
// [2026-12-13] 앱 버전. package.json·CHANGELOG·Index.html 바닥글과 같아야 한다(publish.sh와 테스트가 확인).
const APP_VERSION = "1.25.0";
// [2026-12-13] 새 버전 알림: 안내 페이지(GitHub Pages)에 배포 때 자동으로 만들어지는 최신 버전 정보.
const UPDATE_INFO_URL_ = "https://juzack.github.io/MoaFolio/latest.json";
// [2026-12-13 v1.3.1] 확인 주기·중지는 latest.json의 "check"로 원격 조절한다. 아래는 기본값과 안전 범위.
const UPDATE_CHECK_TTL_MS_ = 24 * 60 * 60 * 1000;     // 기본 주기: 하루. latest.json에 check.intervalHours가 없을 때
const UPDATE_CHECK_MIN_HOURS_ = 6;                    // 원격으로 정할 수 있는 가장 짧은 주기
const UPDATE_CHECK_MAX_HOURS_ = 7 * 24;               // 가장 긴 주기
const UPDATE_CHECK_PAUSED_TTL_MS_ = 7 * 24 * 60 * 60 * 1000; // 확인을 멈춘 동안에도 7일에 한 번은 설정만 다시 읽는다(다시 켤 수 있게)
const UPDATE_CHECK_FAIL_TTL_MS_ = 60 * 60 * 1000;     // 실패하면 1시간 동안 다시 묻지 않음
const BOARDS_BASE_HEADERS = ["Board_ID", "Board_Name", "Board_Password", "Created_At", "Last_Accessed", "Is_Visible"];
const TOPICS_BASE_HEADERS = ["Board_ID", "Topic_Name", "Timestamp"];
const POSTS_BASE_HEADERS = ["Board_ID", "Post_ID", "Topic", "Name", "Content", "File_ID", "File_MimeType", "Timestamp", "Author_ID", "Author_Name", "Sort_Order"];
const COMMENTS_BASE_HEADERS = ["Board_ID", "Post_ID", "Commenter_Name", "Comment_Content", "Timestamp", "Comment_ID", "Author_ID"];
const USERS_BASE_HEADERS = ["User_ID", "User_Name", "Password", "Role", "Created_At"];
const BOARD_PERMS_BASE_HEADERS = ["Permission_ID", "Board_ID", "User_ID", "Permission_Level"];

// [2026-11-26] M1 인증·세션·시도 제한 상수
const PBKDF2_ITERATIONS = 200;
const SESSION_TTL_SEC = 21600;
// [v1.9.7] 쓰기 잠금 대기(ms). 부하 시험(30명 동시 글)에서 20초로는 8명만 들어가 25초로 늘렸다. 실행 한도(6분)·동시 실행 수 안에서 정한다.
// [v1.15.1] 25초 → 40초. 30명이 한꺼번에 쓰면 잠금 안 시간(약 0.5초)이 쌓여 마지막 몇 명이 25초를 넘겼고,
// 실패하고 처음부터 다시 줄 서느라 40초 넘게 걸렸다. 쓰기 요청은 화면 쪽 시간 제한이 없어 더 기다려도 끊기지 않는다.
const WRITE_LOCK_WAIT_MS = 40000;
// [v1.17.0] 학생 댓글 달기는 글 쓰기와 다른 줄(문서 잠금)에 선다. 30명이 글과 댓글을 함께 쓰면
// 한 줄에 60건이 쌓여 늦은 학생이 40초 가까이 기다렸다. 시험 사본 실측(2026-12-27): 문서 잠금끼리는 차례를 지키고,
// 스크립트 잠금과는 서로 막지 않는다. 문서 잠금은 로그인한 사람과 상관없이 시트 하나에 한 줄이다.
// false로 바꾸면 댓글도 예전처럼 스크립트 잠금 하나로 줄 선다(되돌리기 스위치).
const USE_SEPARATE_COMMENT_LOCK = true;
// [v1.18.0] 접속 기록(Last_Accessed)은 프로젝트마다 이 시간(초)에 한 번만 시트에 쓴다.
const TOUCH_BOARD_THROTTLE_SEC = 300;
const SETTINGS_CACHE_KEY = "AUTH_SETTINGS_CACHE";
const SETTINGS_CACHE_TTL_SEC = 60;
const USERS_CACHE_KEY = "AUTH_USERS_CACHE";
const USERS_CACHE_TTL_SEC = 60;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_SEC = 300;
// 암호는 접속한 사람마다 따로 센다(한 학생이 틀려도 반 전체가 막히지 않게). 마구 넣어 보는 것은 전체 상한이 막는다.
const RATE_LIMIT_SHARED_MAX = 60;
const RATE_LIMIT_STUDENT_NAME_MAX = 20;
// [v1.22.1] 교사 암호의 전체 상한. 손님 표를 새로 받아 가며 계속 넣어 보는 것을 막는다. 교사로 로그인한 적이 있는 기기는 세지 않는다.
const RATE_LIMIT_ADMIN_SHARED_MAX = 30;
const RATE_LIMIT_ADMIN_SHARED_KEY = "RL_ADMIN_SHARED";
// [2026-11-27] M2a 보드 grant 상한, 보드 메타/세대 캐시(TTL 60초) 및 에포크 키, 캐시 크기 상한(CacheService 키당 100KB 한도 대비)
const MAX_BOARD_GRANTS = 50;
const MAX_CACHE_BYTES = 90 * 1024;
const SETTINGS_EPOCH_KEY = "AUTH_EPOCH_SETTINGS";
const BOARD_GEN_CACHE_PREFIX = "AUTH_BOARD_GEN_";
const BOARD_GEN_EPOCH_PREFIX = "AUTH_EPOCH_BOARDGEN_";
const BOARD_GEN_CACHE_TTL_SEC = 60;
const BOARDS_META_CACHE_KEY = "AUTH_BOARDS_META_CACHE";
const BOARDS_META_EPOCH_KEY = "AUTH_EPOCH_BOARDS_META";
const BOARDS_META_CACHE_TTL_SEC = 60;
// [2026-11-27] M2b 보드 권한 캐시(TTL 60초, 에포크 검증) 및 업로드 용량 상한(20MB)
const BOARD_PERMS_CACHE_KEY = "AUTH_BOARD_PERMS_CACHE";
const BOARD_PERMS_EPOCH_KEY = "AUTH_EPOCH_BOARD_PERMS";
const BOARD_PERMS_CACHE_TTL_SEC = 60;
const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;
// [2026-11-27] M3 소프트 삭제·휴지통 자동 정리·가벼운 동기화 버전 상수
const SOFT_DELETE_COLUMNS = ["Status", "Deleted_At", "Deleted_By", "Delete_Op_ID", "Deleted_Root"];
const TRASH_CLEANUP_TRIGGER_ID_KEY = "TRASH_CLEANUP_TRIGGER_ID";
const TRASH_CLEANUP_MAX_OPS = 200;
const VER_LOBBY_KEY = "VER_LOBBY";
const VER_BOARD_PREFIX = "VER_BOARD_";
// [2026-11-27] M4 보드 정책·고정·카드색·승인·주제 숨김·좋아요 상수 및 판정 메타 캐시(TTL 60초 + 에포크)
const BOARD_POLICY_COLUMNS = ["Is_Frozen", "Allow_Comments", "Allow_Reactions", "Require_Approval"];
const BOARD_THEME_COLUMNS = ["Board_Theme"];
const ALLOWED_BOARD_THEMES = ["clean", "classic", "midnight", "pop"];
const BOARD_COVER_COLUMNS = ["Board_Cover", "Board_Cover_File_IDs"];
const BOARD_JOIN_COLUMNS = ["Join_Key_Required", "Join_Key"];
// [v1.24.0] 공개 범위 '링크로만'(TRUE면 학생 로비 목록에서 빠지고 링크로는 열린다). 빈 칸 = 로비에 보임. 처음 저장할 때 끝에 만든다.
const BOARD_SCOPE_COLUMNS = ["Link_Only"];
// [v1.25.0] 이 프로젝트의 학생 권한(Editor=편집 가능, Viewer=읽기 전용). 빈 칸 = 환경 설정의 학생 기본 권한을 따른다.
const BOARD_PERMISSION_COLUMNS = ["Student_Permission"];
// [v1.9.0 UX-10] 프로젝트별 처음 보이는 방식·정렬. 기존 사본에는 칸이 없으므로 처음 저장할 때 끝에 만든다(빈 칸 = 칸반·등록순).
// [v1.16.0] Masonry_Layout: 프로젝트별 담벼락 배치(grid=줄맞춤, masonry=빈틈없이, 빈 칸=환경 설정의 기본값 따르기).
const BOARD_VIEW_COLUMNS = ["Default_View", "Default_Sort", "Default_Card_Comments", "Masonry_Layout"];
const ALLOWED_DEFAULT_VIEWS = ["kanban", "masonry", "timeline", "table"];
const ALLOWED_DEFAULT_SORTS = ["asc", "desc"];
const ALLOWED_DEFAULT_CARD_COMMENTS = ["show", "hide"];
const ALLOWED_BOARD_MASONRY_LAYOUTS = ["default", "grid", "masonry"];
const JOIN_GEN_CACHE_PREFIX = "AUTH_JOIN_GEN_";
const JOIN_GEN_EPOCH_PREFIX = "AUTH_EPOCH_JOIN_GEN_";
const JOIN_KEY_MIN_LEN = 22;
const ALLOWED_COVER_IMAGE_MIMES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const BOARD_COVER_PHOTOS_MAX = 30;
const POST_M4_COLUMNS = ["Is_Pinned", "Pinned_At", "Card_Color", "Approval"];
const TOPIC_M4_COLUMNS = ["Is_Hidden"];
const REACTIONS_HEADERS = ["Reaction_ID", "Board_ID", "Post_ID", "User_ID", "Type", "Created_At"];
const ALLOWED_CARD_COLORS = {
    "": true,
    red: true,
    orange: true,
    yellow: true,
    green: true,
    blue: true,
    purple: true,
    gray: true
};
const TOPICS_META_CACHE_KEY = "AUTH_TOPICS_META_CACHE";
const TOPICS_META_EPOCH_KEY = "AUTH_EPOCH_TOPICS_META";
const TOPICS_META_CACHE_TTL_SEC = 60;
const POSTS_META_CACHE_KEY = "AUTH_POSTS_PENDING_META_CACHE";
const POSTS_META_EPOCH_KEY = "AUTH_EPOCH_POSTS_PENDING_META";
const POSTS_META_CACHE_TTL_SEC = 60;
const LOBBY_COUNTS_CACHE_KEY = "AUTH_LOBBY_COUNTS_CACHE";
const LOBBY_COUNTS_EPOCH_KEY = "AUTH_EPOCH_LOBBY_COUNTS";
// [성능] 로비 글 수·대표 사진 집계는 화면 표시에만 쓰고 접근 권한 판단에는 쓰지 않으므로 10분 유지한다.
// 앱 안의 글·주제·보드 변경과 시트 직접 입력(onEdit)은 즉시 무효화한다. 행 삭제처럼 onEdit가 없는 변경은
// 10분 안에 반영되고, 시트 메뉴 [MoaFolio] > 화면 데이터 새로 고침으로 바로 반영할 수 있다.
// 숨김·암호·얼리기·승인 같은 권한 판단 캐시(보드·주제·글 메타, 설정)는 60초 그대로다.
const LOBBY_COUNTS_CACHE_TTL_SEC = 600;
const ALLOWED_LOBBY_LAYOUTS = ["band", "preview", "list"];
// [2026-11-27] M5 링크 분리·미리보기·첨부 교체 상수
const POST_M5_COLUMNS = ["Link_URL", "Link_Title", "Link_Description", "Link_Image", "Link_Site", "Link_Kind", "Replaced_File_IDs"];
const LINK_URL_MAX_LEN = 2000;
const LINK_TITLE_MAX_LEN = 200;
const LINK_DESC_MAX_LEN = 500;
const LINK_SITE_MAX_LEN = 120;
const LINK_PREVIEW_MAX_BYTES = 300 * 1024;
const LINK_PREVIEW_MAX_REDIRECTS = 3;
const LINK_PREVIEW_OK_TTL_SEC = SESSION_TTL_SEC; // GAS CacheService 최대 6시간(21600초)
const LINK_PREVIEW_FAIL_TTL_SEC = 10 * 60;
const LINK_PREVIEW_RL_MIN_MAX = 10;
const LINK_PREVIEW_RL_MIN_WINDOW_SEC = 60;
const LINK_PREVIEW_RL_6H_MAX = 200;
const LINK_PREVIEW_RL_6H_WINDOW_SEC = SESSION_TTL_SEC; // 6시간(21600초)
// [2026-11-27] M6 수업 운영 편의(일괄 등록·보드 복제·포트폴리오 PDF·CSV) 상수
const BULK_REGISTER_MAX_LINES = 100;
// [v1.7.9] 주제 여러 개 한 번에 만들기(addTopics) 한 번에 보낼 수 있는 최대 개수
const ADD_TOPICS_MAX = 30;
const CLONE_BOARD_MAX_POSTS = 100;
const CLONE_BOARD_MAX_FILES = 30;
const PORTFOLIO_MAX_IMAGES = 30;
const PORTFOLIO_MAX_IMAGE_WIDTH_PT = 450;
const EXPORT_RL_KEY = "RL_EXPORT";
const EXPORT_RL_MAX = 10;
const EXPORT_RL_WINDOW_SEC = 60;

/**
 * 실행 중인 스프레드시트의 ID를 동적으로 판별합니다.
 * 활성 스프레드시트를 얻지 못하면 오류로 실패합니다(운영 시트로의 폴백 방지).
 */
function getDynamicSheetId_() {
    const activeSS = SpreadsheetApp.getActiveSpreadsheet();
    if (!activeSS) {
        throw new Error("활성 스프레드시트를 찾을 수 없습니다. 스프레드시트에 바인딩된 스크립트에서 실행해 주세요.");
    }
    return activeSS.getId();
}

/**
 * 구글 드라이브 내에 MoaFolio 전용 공간 및 첨부파일 폴더를 동적으로 확보하고 ID를 반환합니다.
 */
function getDynamicFolderId_() {
    return getMainFolder_().getId();
}

// [성능] 한 번의 요청(실행) 안에서 MoaFolio_Files 폴더를 한 번만 읽는다.
let MAIN_FOLDER_MEMO_ = null;

/**
 * MoaFolio_Files 폴더(Folder 객체)를 반환한다. 저장된 ID가 없거나 열리지 않으면 공간을 다시 만든다.
 */
function getMainFolder_() {
    if (MAIN_FOLDER_MEMO_) return MAIN_FOLDER_MEMO_;
    const props = PropertiesService.getScriptProperties();
    const cachedFolderId = props.getProperty("FOLDER_ID");

    if (cachedFolderId) {
        try {
            MAIN_FOLDER_MEMO_ = DriveApp.getFolderById(cachedFolderId);
            return MAIN_FOLDER_MEMO_;
        } catch (e) {
            console.warn("캐싱된 폴더 ID를 드라이브에서 찾을 수 없습니다. 재구성합니다.");
        }
    }

    MAIN_FOLDER_MEMO_ = DriveApp.getFolderById(initializeSpace_());
    return MAIN_FOLDER_MEMO_;
}

const UPLOAD_FOLDER_CACHE_TTL_SEC = 21600;

function uploadFolderCacheKey_(mainFolderId, safeBoardName) {
    // 캐시 키 길이 제한(250자) 때문에 이름을 짧은 해시로 줄인다. 충돌해도 아래에서 폴더 이름을 다시 맞춰 보므로 잘못 쓰이지 않는다.
    const text = String(mainFolderId) + "|" + String(safeBoardName);
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    for (let i = 0; i < text.length; i++) {
        const c = text.charCodeAt(i);
        h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
        h2 = Math.imul(h2 ^ c, 0x5bd1e995) >>> 0;
    }
    return "UPF_" + h1.toString(16) + "_" + h2.toString(16) + "_" + text.length;
}

/**
 * [성능] 프로젝트별 첨부 폴더를 찾는다. 폴더 ID를 6시간 기억해 매번 이름 검색(느림)을 하지 않는다.
 * 기억한 폴더가 지워졌거나 휴지통에 있으면 이름으로 다시 찾고, 휴지통에 있는 폴더는 건너뛴다.
 * 없으면 링크 보기 권한으로 새로 만든다.
 */
function getBoardUploadFolder_(mainFolder, safeBoardName) {
    const cache = CacheService.getScriptCache();
    const key = uploadFolderCacheKey_(mainFolder.getId(), safeBoardName);
    const cachedId = cache.get(key);
    if (cachedId) {
        try {
            const cachedFolder = DriveApp.getFolderById(cachedId);
            // 교사가 드라이브에서 폴더 이름을 바꿨거나 휴지통에 넣었으면 기억한 ID를 쓰지 않는다.
            if (!cachedFolder.isTrashed() && cachedFolder.getName() === safeBoardName) return cachedFolder;
        } catch (e) {}
        try { cache.remove(key); } catch (e) {}
    }

    let targetFolder = null;
    const folderIterator = mainFolder.getFoldersByName(safeBoardName);
    while (folderIterator.hasNext()) {
        const candidate = folderIterator.next();
        if (!candidate.isTrashed()) {
            targetFolder = candidate;
            break;
        }
    }
    if (!targetFolder) {
        targetFolder = mainFolder.createFolder(safeBoardName);
        // [v1.6.0] 새 폴더 자체에는 링크 공유를 걸지 않는다(파일별 공유는 업로드·복제 시 유지).
    }
    try { cache.put(key, targetFolder.getId(), UPLOAD_FOLDER_CACHE_TTL_SEC); } catch (e) {}
    return targetFolder;
}

/** 프로젝트 이름이 바뀌어 폴더 이름이 달라질 때 기억해 둔 폴더 ID를 지운다. */
function forgetBoardUploadFolder_(mainFolderId, safeBoardName) {
    try { CacheService.getScriptCache().remove(uploadFolderCacheKey_(mainFolderId, safeBoardName)); } catch (e) {}
}

/**
 * 구글 드라이브 루트 하위에 MoaFolio 전용 폴더 구조를 자동 구축하고 시트 파일을 내부로 정리 이동합니다.
 */
function initializeSpace_() {
    const sheetId = getDynamicSheetId_();
    let sheetFile;
    try {
        sheetFile = DriveApp.getFileById(sheetId);
    } catch (e) {
        console.error("현재 시트 파일을 DriveApp에서 가져오지 못했습니다.", e);
        throw new Error("첨부파일 저장 폴더를 초기화하지 못했습니다.");
    }
    
    const rootFolder = DriveApp.getRootFolder();
    const spaceName = "MoaFolio_Space";
    const filesContainerName = "MoaFolio_Files";
    
    // 1. 루트 하위에 MoaFolio_Space 전용 폴더 탐색 또는 생성
    let spaceFolder;
    const spaceIterator = rootFolder.getFoldersByName(spaceName);
    if (spaceIterator.hasNext()) {
        spaceFolder = spaceIterator.next();
    } else {
        spaceFolder = rootFolder.createFolder(spaceName);
    }
    
    // 2. 현재 시트 파일을 MoaFolio_Space 내부로 이동
    try {
        const parents = sheetFile.getParents();
        let alreadyInSpace = false;
        while (parents.hasNext()) {
            const parent = parents.next();
            if (parent.getId() === spaceFolder.getId()) {
                alreadyInSpace = true;
                break;
            }
        }
        
        if (!alreadyInSpace) {
            spaceFolder.addFile(sheetFile);
            const oldParents = sheetFile.getParents();
            while (oldParents.hasNext()) {
                const oldParent = oldParents.next();
                if (oldParent.getId() !== spaceFolder.getId()) {
                    oldParent.removeFile(sheetFile);
                }
            }
        }
    } catch (e) {
        console.warn("시트 파일 이동 중 예외 발생: ", e);
    }
    
    // 3. MoaFolio_Space 하위에 첨부파일 보관용 MoaFolio_Files 폴더 탐색 또는 생성
    let filesFolder;
    const filesIterator = spaceFolder.getFoldersByName(filesContainerName);
    if (filesIterator.hasNext()) {
        filesFolder = filesIterator.next();
    } else {
        filesFolder = spaceFolder.createFolder(filesContainerName);
        // [v1.6.0] 새 폴더 자체에는 링크 공유를 걸지 않는다(파일별 공유는 업로드·복제 시 유지).
    }
    
    const targetFolderId = filesFolder.getId();
    PropertiesService.getScriptProperties().setProperty("FOLDER_ID", targetFolderId);
    
    return targetFolderId;
}

let _cachedSS = null;

/**
 * 전역 스프레드시트 인스턴스를 캐싱하여 반환합니다.
 */
function getSpreadsheet_() {
    if (!_cachedSS) {
        const activeSS = SpreadsheetApp.getActiveSpreadsheet();
        if (!activeSS) {
            throw new Error("활성 스프레드시트를 찾을 수 없습니다.");
        }
        _cachedSS = activeSS;
    }
    return _cachedSS;
}

/**
 * 시트 텍스트 값을 정규화합니다(앞의 작은따옴표 접두사 및 양쪽 공백 제거).
 */
function normalizeSheetText_(val) {
    if (val === undefined || val === null) return "";
    return String(val).replace(/^'/, "").trim();
}

/**
 * 관리자 다이얼로그 HTML 삽입용 이스케이프 헬퍼.
 */
function escapeHtml_(str) {
    if (str === undefined || str === null) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

/**
 * href 속성용 URL 검증 및 HTML 이스케이프 (http/https만 허용).
 */
function escapeHrefUrl_(url) {
    const clean = normalizeSheetText_(url);
    if (!/^https?:\/\//i.test(clean)) {
        return "#";
    }
    return escapeHtml_(clean);
}

/**
 * 바이트 배열(GAS signed byte 또는 unsigned byte)을 소문자 16진수 문자열로 변환합니다.
 */
function bytesToHex_(bytes) {
    let hex = "";
    for (let i = 0; i < bytes.length; i++) {
        const v = bytes[i] & 0xff;
        hex += (v < 16 ? "0" : "") + v.toString(16);
    }
    return hex;
}

/**
 * 상수 시간 문자열 비교.
 */
function constantTimeEquals_(a, b) {
    const sa = String(a || "");
    const sb = String(b || "");
    if (sa.length !== sb.length) return false;
    let diff = 0;
    for (let i = 0; i < sa.length; i++) {
        diff |= (sa.charCodeAt(i) ^ sb.charCodeAt(i));
    }
    return diff === 0;
}

/**
 * UTF-8 문자열을 GAS signed byte[] (-128..127)로 변환합니다.
 */
function stringToUtf8Bytes_(str) {
    return Utilities.newBlob(String(str)).getBytes();
}

/**
 * 스프레드시트 [MoaFolio] 메뉴 UI 컨텍스트에서만 실행을 허용합니다.
 * 웹앱(google.script.run) 경유 호출 시 SpreadsheetApp.getUi()가 실패하므로 즉시 예외를 던집니다.
 */
function requireSheetUi_() {
    let ui = null;
    try {
        ui = SpreadsheetApp.getUi();
    } catch (e) {
        throw new Error("이 기능은 스프레드시트 [MoaFolio] 메뉴에서만 실행할 수 있습니다.");
    }
    if (!ui) {
        throw new Error("이 기능은 스프레드시트 [MoaFolio] 메뉴에서만 실행할 수 있습니다.");
    }
    return ui;
}

/**
 * 스프레드시트 UI 컨텍스트이면서, 현재 실행 사용자(ActiveUser)와
 * 스크립트 유효 사용자(EffectiveUser)의 이메일이 비어 있지 않고 같을 때만 허용한다.
 * 대화상자에서 google.script.run으로 호출하는 공개 서버 함수의 웹앱 악용을 차단한다.
 */
function requireSheetOwnerContext_() {
    const ui = requireSheetUi_();
    let activeEmail = "";
    let effectiveEmail = "";
    try {
        const activeUser = Session.getActiveUser();
        const effectiveUser = Session.getEffectiveUser();
        activeEmail = activeUser && typeof activeUser.getEmail === "function" ? String(activeUser.getEmail() || "").trim().toLowerCase() : "";
        effectiveEmail = effectiveUser && typeof effectiveUser.getEmail === "function" ? String(effectiveUser.getEmail() || "").trim().toLowerCase() : "";
    } catch (e) {
        throw new Error("스프레드시트 소유자 계정에서만 실행할 수 있습니다.");
    }
    if (!activeEmail || !effectiveEmail || activeEmail !== effectiveEmail) {
        throw new Error("스프레드시트 소유자 계정에서만 실행할 수 있습니다.");
    }
    return { ui: ui, email: activeEmail };
}

/**
 * 안내형 배포에서 저장 가능한 Google Apps Script 웹앱 /exec URL 형식인지 검증한다.
 * 허용 형식:
 * - https://script.google.com/macros/s/<id>/exec
 * - https://script.google.com/a/macros/<domain>/s/<id>/exec
 */
const GUIDED_WEB_APP_URL_REGEX_ = /^https:\/\/script\.google\.com\/(?:macros\/s\/[A-Za-z0-9_-]+|a\/macros\/[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+\/s\/[A-Za-z0-9_-]+)\/exec$/;

function isValidGuidedWebAppUrl_(url) {
    const trimmed = String(url || "").trim();
    if (!trimmed) return false;
    return GUIDED_WEB_APP_URL_REGEX_.test(trimmed);
}

/**
 * 예외를 클라이언트 응답 객체로 변환합니다. LOCK_BUSY는 일시 오류 메시지로 통일합니다.
 */
function formatServerError_(error) {
    const msg = error && error.message ? String(error.message) : String(error);
    if (msg.indexOf("LOCK_BUSY:") === 0) {
        return { success: false, message: "서버가 혼잡합니다. 잠시 후 다시 시도해 주세요." };
    }
    return { success: false, message: "서버 처리 중 오류 발생: " + error.toString() };
}

/**
 * PropertiesService에서 서버 비밀값(AUTH_SECRET)을 가져옵니다.
 * 없으면 잠금 안에서 Utilities.getUuid() 2개를 이어 최초 1회 생성합니다.
 * tryLock 실패 시 쓰지 않고 LOCK_BUSY 예외를 던집니다.
 */
// [성능] 한 번의 요청(실행) 안에서는 인증 비밀값을 다시 읽지 않는다.
// Apps Script 전역 변수는 실행마다 새로 시작하므로 요청 사이에 값이 남지 않는다.
let AUTH_SECRET_MEMO_ = null;

function getAuthSecret_() {
    if (AUTH_SECRET_MEMO_) return AUTH_SECRET_MEMO_;
    const cache = CacheService.getScriptCache();
    let secret = cache.get("AUTH_SECRET_CACHE");
    if (secret) {
        AUTH_SECRET_MEMO_ = secret;
        return secret;
    }

    const props = PropertiesService.getScriptProperties();
    secret = props.getProperty("AUTH_SECRET");
    if (secret) {
        try { cache.put("AUTH_SECRET_CACHE", secret, SESSION_TTL_SEC); } catch (e) {}
        AUTH_SECRET_MEMO_ = secret;
        return secret;
    }

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(10000)) {
        throw new Error("LOCK_BUSY: 서버가 혼잡하여 인증 키를 초기화하지 못했습니다.");
    }
    try {
        secret = props.getProperty("AUTH_SECRET");
        if (!secret) {
            secret = Utilities.getUuid() + Utilities.getUuid();
            props.setProperty("AUTH_SECRET", secret);
        }
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }
    try { cache.put("AUTH_SECRET_CACHE", secret, SESSION_TTL_SEC); } catch (e) {}
    return secret;
}

function computeSha256Hex_(text) {
    const bytes = Utilities.computeDigest(
        Utilities.DigestAlgorithm.SHA_256,
        String(text),
        Utilities.Charset.UTF_8
    );
    return bytesToHex_(bytes);
}

function computeHmacSha256Hex_(value, key) {
    const bytes = Utilities.computeHmacSha256Signature(
        String(value),
        String(key),
        Utilities.Charset.UTF_8
    );
    return bytesToHex_(bytes);
}

/**
 * 암호/저장값 지문: SHA-256(값 + 서버비밀값) 앞 16자.
 */
function computeFingerprint_(value) {
    return computeSha256Hex_(String(value) + getAuthSecret_()).substring(0, 16);
}

/**
 * 서명된 게스트 토큰(guest_<id>.<서명 앞 32자>) 생성 및 검증.
 */
function signGuestSignature_(guestId) {
    return computeHmacSha256Hex_(String(guestId), getAuthSecret_()).substring(0, 32);
}

function signGuestId_(guestId) {
    return guestId + "." + signGuestSignature_(guestId);
}

function promoteLegacyGuestNoLock_(guestId) {
    try {
        const hash24 = computeSha256Hex_(String(guestId)).substring(0, 24);
        const propKey = "GUEST_PROMOTED_" + hash24;
        const props = PropertiesService.getScriptProperties();
        if (props.getProperty(propKey)) {
            return false;
        }
        props.setProperty(propKey, new Date().toISOString());
        return true;
    } catch (e) {
        console.warn("옛 손님 열쇠 승격 기록 실패, 새 신분 발급: ", e);
        return false;
    }
}

function resolveGuestToken_(rawGuestToken, options) {
    const raw = String(rawGuestToken || "").trim();
    if (raw) {
        const dotIdx = raw.indexOf(".");
        if (dotIdx !== -1) {
            const guestId = raw.substring(0, dotIdx);
            const sig = raw.substring(dotIdx + 1);
            if (/^guest_[A-Za-z0-9_-]{4,80}$/.test(guestId) && sig.length === 32) {
                const expected = signGuestSignature_(guestId);
                if (constantTimeEquals_(sig, expected)) {
                    return { guestId: guestId, guestToken: raw };
                }
            }
        } else if (/^guest_[A-Za-z0-9_-]{4,80}$/.test(raw)) {
            // M1/v1.6.2: 서명 없는 옛 guest_ 토큰은 ScriptProperties 기록으로 정말 1회만 승격한다.
            let promoted = false;
            if (options && options.insideLock) {
                promoted = promoteLegacyGuestNoLock_(raw);
            } else {
                const lockRes = withScriptLock_(function () {
                    promoted = promoteLegacyGuestNoLock_(raw);
                    return null;
                });
                if (lockRes) {
                    promoted = false;
                }
            }
            if (promoted) {
                return { guestId: raw, guestToken: signGuestId_(raw) };
            }
        }
    }
    const newGuestId = "guest_" + Utilities.getUuid();
    return { guestId: newGuestId, guestToken: signGuestId_(newGuestId) };
}

/**
 * [v1.6.2] 오프라인/재시도 중복 방지용 요청 ID 헬퍼.
 * 보장 범위: CacheService 기반이라 6시간(21600초) 안·캐시가 지워지지 않은 경우에만 중복을 막는다.
 */
const REQUEST_ID_REGEX_ = /^req_[A-Za-z0-9_-]{16,64}$/;
const REQUEST_DEDUPE_PREFIX_ = "REQ_";

function normalizeClientRequestId_(raw) {
    if (typeof raw !== "string") return "";
    const trimmed = raw.trim();
    return REQUEST_ID_REGEX_.test(trimmed) ? trimmed : "";
}

function checkRequestDedupe_(boardId, action, requestId, authorId) {
    if (!boardId || !action || !requestId) return { hit: false };
    try {
        const raw = CacheService.getScriptCache().get(REQUEST_DEDUPE_PREFIX_ + boardId + "_" + action + "_" + requestId);
        if (!raw) return { hit: false };
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || !parsed.response) return { hit: false };
        if (String(parsed.authorId || "") !== String(authorId || "")) {
            return {
                hit: true,
                conflict: true,
                error: {
                    success: false,
                    code: "CONFLICT",
                    message: "요청이 겹쳤어요. 다시 시도해 주세요."
                }
            };
        }
        return {
            hit: true,
            conflict: false,
            response: Object.assign({}, parsed.response, { duplicate: true })
        };
    } catch (e) {
        console.warn("중복 요청 확인 실패 (계속 진행): ", e);
        return { hit: false };
    }
}

function saveRequestDedupe_(boardId, action, requestId, authorId, responseObj) {
    if (!boardId || !action || !requestId || !responseObj) return;
    try {
        const key = REQUEST_DEDUPE_PREFIX_ + boardId + "_" + action + "_" + requestId;
        const val = JSON.stringify({
            authorId: String(authorId || ""),
            response: responseObj
        });
        CacheService.getScriptCache().put(key, val, SESSION_TTL_SEC);
    } catch (e) {
        console.warn("중복 요청 기록 저장 실패 (쓰기는 성공 처리): ", e);
    }
}

/**
 * 캐시 에포크 조회·생성·갱신 유틸.
 * 무효화 시 에포크를 새 UUID로 교체하고 기존 항목을 삭제해,
 * 늦게 기록된 옛 스냅샷(entry.epoch !== 현재 에포크)이 읽기에서 자동 거부되도록 한다.
 */
function ensureCacheEpoch_(epochKey) {
    const cache = CacheService.getScriptCache();
    const existing = cache.get(epochKey);
    if (existing) {
        return { epoch: existing, created: false };
    }
    const fresh = Utilities.getUuid();
    try {
        cache.put(epochKey, fresh, SESSION_TTL_SEC);
    } catch (e) {}
    return { epoch: fresh, created: true };
}

function bumpCacheEpoch_(epochKey, cacheKeyToRemove) {
    const cache = CacheService.getScriptCache();
    try {
        cache.put(epochKey, Utilities.getUuid(), SESSION_TTL_SEC);
    } catch (e) {}
    if (cacheKeyToRemove) {
        try {
            cache.remove(cacheKeyToRemove);
        } catch (e) {}
    }
}

/**
 * 설정·세대 캐시 무효화 및 조회 (TTL 60초, 에포크 검증).
 */
function invalidateSettingsCache_() {
    bumpCacheEpoch_(SETTINGS_EPOCH_KEY, SETTINGS_CACHE_KEY);
}

function invalidateBoardGenCache_(boardId) {
    const id = String(boardId || "").trim();
    if (!id) return;
    bumpCacheEpoch_(BOARD_GEN_EPOCH_PREFIX + id, BOARD_GEN_CACHE_PREFIX + id);
}

function invalidateBoardsMetaCache_() {
    bumpCacheEpoch_(BOARDS_META_EPOCH_KEY, BOARDS_META_CACHE_KEY);
    invalidateLobbyCountsCache_();
}

/**
 * 보드 메타(존재·Is_Visible·Board_Password 등) 캐시 조회 (TTL 60초, 에포크 검증).
 * 6시간 원본 캐시와 분리해 onEdit가 발생하지 않는 시트 행 삭제·직접 수정도 최대 60초 내에 반영한다.
 */
function readBoardsMeta_() {
    const cache = CacheService.getScriptCache();
    const epInfo = ensureCacheEpoch_(BOARDS_META_EPOCH_KEY);
    const epochBefore = epInfo.epoch;
    if (!epInfo.created) {
        const cachedRaw = cache.get(BOARDS_META_CACHE_KEY);
        if (cachedRaw) {
            try {
                const parsed = JSON.parse(cachedRaw);
                if (parsed && parsed.epoch === epochBefore && Array.isArray(parsed.boards)) {
                    return parsed.boards;
                }
            } catch (e) {}
        }
    }

    const allBoards = getSheetDataAsObjects_(getSheet_("Boards"));
    const boards = allBoards.filter(function (b) { return isRowActive_(b.Status); });
    const jsonString = JSON.stringify({ epoch: epochBefore, boards: boards });
    if (cache.get(BOARDS_META_EPOCH_KEY) === epochBefore) {
        putCacheIfUnderLimit_(cache, BOARDS_META_CACHE_KEY, jsonString, jitteredMetaTtl_(BOARDS_META_CACHE_TTL_SEC));
    }
    return boards;
}

function findBoardMeta_(boardId) {
    const targetId = String(boardId || "").trim();
    if (!targetId) return null;
    const boards = readBoardsMeta_();
    for (let i = 0; i < boards.length; i++) {
        if (String(boards[i].Board_ID || "").trim() === targetId) {
            return boards[i];
        }
    }
    return null;
}

/**
 * 보드 행에서 M4 정책 4종을 빈 칸 기본값 규칙에 따라 파싱한다.
 */
function extractBoardPolicy_(boardRow) {
    const src = boardRow || {};
    return {
        isFrozen: normalizeSheetText_(src.Is_Frozen).toUpperCase() === "TRUE",
        allowComments: normalizeSheetText_(src.Allow_Comments).toUpperCase() !== "FALSE",
        allowReactions: normalizeSheetText_(src.Allow_Reactions).toUpperCase() !== "FALSE",
        requireApproval: normalizeSheetText_(src.Require_Approval).toUpperCase() === "TRUE",
        requireJoinKey: normalizeSheetText_(src.Join_Key_Required).toUpperCase() === "TRUE"
    };
}

function jitteredMetaTtl_(baseSec) {
    const base = Math.max(10, Number(baseSec) || 60);
    return Math.max(10, base - Math.floor(Math.random() * 10));
}

function generateJoinKey_() {
    const hex = Utilities.getUuid().replace(/-/g, "");
    const bytes = [];
    for (let i = 0; i < hex.length; i += 2) {
        const b = parseInt(hex.substring(i, i + 2), 16);
        bytes.push(b > 127 ? b - 256 : b);
    }
    if (typeof Utilities.base64EncodeWebSafe === "function") {
        return Utilities.base64EncodeWebSafe(bytes).replace(/=+$/, "");
    }
    // base64EncodeWebSafe가 없는 환경용 UUID 기반 122비트 무작위 base64url 인코딩 폴백
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    let out = "";
    for (let i = 0; i < bytes.length; i += 3) {
        const b0 = bytes[i] & 0xff;
        const b1 = i + 1 < bytes.length ? (bytes[i + 1] & 0xff) : 0;
        const b2 = i + 2 < bytes.length ? (bytes[i + 2] & 0xff) : 0;
        const triple = (b0 << 16) | (b1 << 8) | b2;
        out += alphabet[(triple >> 18) & 63];
        out += alphabet[(triple >> 12) & 63];
        if (i + 1 < bytes.length) out += alphabet[(triple >> 6) & 63];
        if (i + 2 < bytes.length) out += alphabet[triple & 63];
    }
    return out;
}

function isValidJoinKey_(raw) {
    if (typeof raw !== "string") return false;
    const trimmed = normalizeSheetText_(raw);
    return trimmed.length >= JOIN_KEY_MIN_LEN && trimmed.length <= 128 && /^[A-Za-z0-9_-]+$/.test(trimmed);
}

function invalidateJoinGenCache_(boardId) {
    const id = String(boardId || "").trim();
    if (!id) return;
    bumpCacheEpoch_(JOIN_GEN_EPOCH_PREFIX + id, JOIN_GEN_CACHE_PREFIX + id);
}

/**
 * 잠금 안에서 중첩 잠금 없이 비밀값 세대 번호를 동기화한다.
 * 반드시 ScriptLock을 이미 잡은 상태에서만 호출한다.
 */
function syncSecretGenerationNoLock_(key, currentPlaintext) {
    const keyStr = String(key || "").trim();
    const propKey = "SECRET_STATE_" + keyStr;
    const currentFp = computeFingerprint_(normalizeSheetText_(currentPlaintext));
    const props = PropertiesService.getScriptProperties();

    let latest = null;
    const raw = props.getProperty(propKey);
    if (raw) {
        try { latest = JSON.parse(raw); } catch (e) { latest = null; }
    }
    if (latest && latest.fp === currentFp && typeof latest.gen === "number") {
        return latest.gen;
    }

    const nextGen = latest ? (Number(latest.gen) || 0) + 1 : 1;
    const finalState = { gen: nextGen, fp: currentFp };
    props.setProperty(propKey, JSON.stringify(finalState));
    if (keyStr.indexOf("BOARD_") === 0) {
        invalidateBoardGenCache_(keyStr.substring(6));
    } else if (keyStr.indexOf("JOIN_") === 0) {
        invalidateJoinGenCache_(keyStr.substring(5));
    } else {
        invalidateSettingsCache_();
    }
    return finalState.gen;
}

function getJoinKeyGen_(boardId, currentJoinKey, options) {
    const id = String(boardId || "").trim();
    const keyVal = normalizeSheetText_(currentJoinKey);
    const readOnly = Boolean(options && options.readOnly);
    const currentFp = computeFingerprint_(keyVal);
    if (options && options.insideLock) {
        if (readOnly) {
            const props = PropertiesService.getScriptProperties();
            const raw = props.getProperty("SECRET_STATE_JOIN_" + id);
            if (raw) {
                try {
                    const parsed = JSON.parse(raw);
                    if (parsed && typeof parsed.gen === "number") {
                        return parsed.fp === currentFp ? parsed.gen : -1;
                    }
                } catch (e) {}
            }
            return -1;
        }
        return syncSecretGenerationNoLock_("JOIN_" + id, keyVal);
    }

    // 잠금 밖 읽기 경로는 세대 상태를 절대 쓰거나 올리지 않는다(옛 열쇠로 세대를 덮어쓰는 경합 차단).
    const cache = CacheService.getScriptCache();
    const epochKey = JOIN_GEN_EPOCH_PREFIX + id;
    const cacheKey = JOIN_GEN_CACHE_PREFIX + id;
    const epInfo = ensureCacheEpoch_(epochKey);
    const epochBefore = epInfo.epoch;
    if (!epInfo.created) {
        const cachedRaw = cache.get(cacheKey);
        if (cachedRaw) {
            try {
                const parsed = JSON.parse(cachedRaw);
                if (parsed && parsed.epoch === epochBefore && typeof parsed.gen === "number" && parsed.fp === currentFp) {
                    return parsed.gen;
                }
            } catch (e) {}
        }
    }

    let gen = -1;
    const props = PropertiesService.getScriptProperties();
    const raw = props.getProperty("SECRET_STATE_JOIN_" + id);
    if (raw) {
        try {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed.gen === "number" && parsed.fp === currentFp) {
                gen = parsed.gen;
            }
        } catch (e) {}
    }
    if (gen >= 0 && cache.get(epochKey) === epochBefore) {
        try {
            cache.put(cacheKey, JSON.stringify({ epoch: epochBefore, gen: gen, fp: currentFp }), BOARD_GEN_CACHE_TTL_SEC);
        } catch (e) {}
    }
    return gen;
}

function hasValidJoinGrant_(session, boardId, currentJoinKey, options) {
    const id = String(boardId || "").trim();
    const keyVal = normalizeSheetText_(currentJoinKey);
    if (!isValidJoinKey_(keyVal)) return false;
    if (!session || !session.grants || !session.grants.join) return false;
    const entry = session.grants.join[id];
    if (!entry || typeof entry !== "object") return false;
    if (typeof entry.gen !== "number" || typeof entry.fp !== "string") return false;
    const currentGen = getJoinKeyGen_(id, keyVal, Object.assign({}, options, { readOnly: true }));
    if (currentGen < 0) return false;
    const currentFp = computeFingerprint_(keyVal);
    return entry.gen === currentGen && constantTimeEquals_(entry.fp, currentFp);
}

/**
 * [2026-11-28] D-B3 보드 테마 정규화 (빈 칸·미허용 값은 clean).
 */
function normalizeBoardTheme_(raw) {
    const value = normalizeSheetText_(raw).toLowerCase();
    return ALLOWED_BOARD_THEMES.indexOf(value) !== -1 ? value : "clean";
}

/**
 * [2026-11-28] D-B3 보드 테마 입력 검증 (허용 목록 외 값은 INVALID_INPUT).
 */
function validateBoardThemeInput_(raw) {
    if (typeof raw !== "string") {
        return { ok: false, code: "INVALID_INPUT", message: "지원하지 않는 테마입니다." };
    }
    const value = raw.trim().toLowerCase();
    if (value === "") {
        return { ok: true, value: "clean" };
    }
    if (ALLOWED_BOARD_THEMES.indexOf(value) === -1) {
        return { ok: false, code: "INVALID_INPUT", message: "지원하지 않는 테마입니다." };
    }
    return { ok: true, value: value };
}

/**
 * [v1.9.0 UX-10] 처음 보이는 방식·정렬 정규화 (빈 칸·칸 없음·미허용 값은 kanban / asc).
 */
function normalizeBoardDefaultView_(raw) {
    const value = normalizeSheetText_(raw).toLowerCase();
    return ALLOWED_DEFAULT_VIEWS.indexOf(value) !== -1 ? value : "kanban";
}

// [v1.10.3] 프로젝트별 카드 댓글 처음 상태(show=펼침, hide=접힘). 빈 칸은 펼침.
function normalizeBoardDefaultCardComments_(raw) {
    const value = normalizeSheetText_(raw).toLowerCase();
    return ALLOWED_DEFAULT_CARD_COMMENTS.indexOf(value) !== -1 ? value : "show";
}

// [v1.16.0] 프로젝트별 담벼락 배치. 빈 칸·미허용 값은 ""(환경 설정의 기본값 따르기).
function normalizeBoardMasonryLayout_(raw) {
    const value = normalizeSheetText_(raw).toLowerCase();
    return value === "grid" || value === "masonry" ? value : "";
}

function normalizeBoardDefaultSort_(raw) {
    const value = normalizeSheetText_(raw).toLowerCase();
    return ALLOWED_DEFAULT_SORTS.indexOf(value) !== -1 ? value : "asc";
}

/**
 * [v1.9.0 UX-10] 처음 보이는 방식·정렬 입력 검증 (허용 목록 외 값은 INVALID_INPUT).
 */
function validateBoardDefaultInput_(raw, allowed, label) {
    const value = typeof raw === "string" ? raw.trim().toLowerCase() : "";
    if (allowed.indexOf(value) === -1) {
        return { ok: false, code: "INVALID_INPUT", message: "지원하지 않는 " + label + "입니다." };
    }
    return { ok: true, value: value };
}

/**
 * [2026-11-29] D-B6 로비 모양 정규화 (빈 칸·미허용 값은 band).
 */
function normalizeLobbyLayout_(raw) {
    const value = normalizeSheetText_(raw).toLowerCase();
    return ALLOWED_LOBBY_LAYOUTS.indexOf(value) !== -1 ? value : "band";
}

/**
 * [2026-11-29] D-B6 로비 모양 입력 검증 (허용 목록 외 값은 INVALID_INPUT).
 */
function validateLobbyLayoutInput_(raw) {
    if (typeof raw !== "string") {
        return { ok: false, code: "INVALID_INPUT", message: "지원하지 않는 로비 모양입니다." };
    }
    const value = raw.trim().toLowerCase();
    if (ALLOWED_LOBBY_LAYOUTS.indexOf(value) === -1) {
        return { ok: false, code: "INVALID_INPUT", message: "지원하지 않는 로비 모양입니다." };
    }
    return { ok: true, value: value };
}

/**
 * [2026-11-29] Q2 로비 머리글 제목·부제목 정규화와 검증.
 * 앞뒤 공백·제어문자를 지우고 글자 수(코드 포인트 기준)를 제한한다.
 */
const LOBBY_TITLE_MAX_CHARS = 40;
const LOBBY_SUBTITLE_MAX_CHARS = 60;

function normalizeLobbyHeaderText_(raw) {
    return String(raw === undefined || raw === null ? "" : raw)
        .replace(/[\u0000-\u001F\u007F]/g, " ")
        .replace(/^'/, "")
        .trim();
}

function validateLobbyHeaderTextInput_(raw, kind) {
    const isTitle = kind === "title";
    const label = isTitle ? "로비 제목" : "로비 부제목";
    const max = isTitle ? LOBBY_TITLE_MAX_CHARS : LOBBY_SUBTITLE_MAX_CHARS;
    if (typeof raw !== "string") {
        return { ok: false, code: "INVALID_INPUT", message: label + " 형식이 올바르지 않습니다." };
    }
    const value = normalizeLobbyHeaderText_(raw);
    if (isTitle && value === "") {
        return { ok: false, code: "INVALID_INPUT", message: "로비 제목을 입력해 주세요." };
    }
    if (Array.from(value).length > max) {
        return { ok: false, code: "INVALID_INPUT", message: label + "은 " + max + "자 이하로 입력해 주세요." };
    }
    return { ok: true, value: value };
}

/**
 * [2026-11-29] D-B9 대표 이미지 MIME/URL/설정/후보 검증 헬퍼.
 * 허용 MIME: jpg, png, webp, gif만 허용 (svg·영상·문서 차단).
 */
function isCoverImageMime_(mime) {
    const clean = String(mime || "").split(";")[0].trim().toLowerCase();
    return ALLOWED_COVER_IMAGE_MIMES.indexOf(clean) !== -1;
}

function buildDriveCoverThumbUrl_(fileId, width) {
    const fid = normalizeSheetText_(fileId);
    if (!fid) return null;
    const w = Math.max(64, Math.min(640, Number(width) || 640));
    return "https://drive.google.com/thumbnail?id=" + encodeURIComponent(fid) + "&sz=w" + w;
}

function parseCoverUploadIdList_(raw) {
    const text = normalizeSheetText_(raw);
    if (!text) return [];
    const parts = text.split(",");
    const out = [];
    for (let i = 0; i < parts.length; i++) {
        const id = String(parts[i] || "").trim();
        if (id && out.indexOf(id) === -1) out.push(id);
    }
    return out;
}

function appendCoverUploadId_(existingRaw, newId) {
    const list = parseCoverUploadIdList_(existingRaw);
    const cleanId = normalizeSheetText_(newId);
    if (cleanId && list.indexOf(cleanId) === -1) {
        list.push(cleanId);
    }
    return list.join(",");
}

function normalizeBoardCoverSetting_(raw) {
    const text = normalizeSheetText_(raw);
    if (!text) return "auto";
    const lower = text.toLowerCase();
    if (lower === "auto") return "auto";
    if (lower === "none") return "none";
    if (text.length > 200 || /[\s,\r\n<>"]/.test(text)) return "auto";
    return text;
}

/**
 * [2026-11-29] D-B9 지정 보드의 대표 이미지 후보(활성·승인·비숨김 모둠·이미지 첨부 글)를 최신순으로 조회한다.
 */
function listEligibleBoardCoverPhotos_(boardId) {
    const targetBid = String(boardId || "").trim();
    if (!targetBid) return [];

    const hiddenTopics = {};
    const topicRows = readTopicsMeta_();
    for (let i = 0; i < topicRows.length; i++) {
        const t = topicRows[i];
        if (String(t.Board_ID || "").trim() === targetBid && t.Is_Hidden) {
            hiddenTopics[t.Topic_Name] = true;
        }
    }

    const pSheet = contentSheet_("Posts", targetBid);
    if (!pSheet || pSheet.getLastRow() <= 1) return [];
    const values = pSheet.getDataRange().getValues();
    if (values.length <= 1) return [];

    const headers = values[0];
    const boardIdIdx = headers.indexOf("Board_ID");
    const topicIdx = headers.indexOf("Topic");
    const fileIdIdx = headers.indexOf("File_ID");
    const fileMimeIdx = headers.indexOf("File_MimeType");
    const timestampIdx = headers.indexOf("Timestamp");
    const statusIdx = headers.indexOf("Status");
    const approvalIdx = headers.indexOf("Approval");
    if (boardIdIdx === -1 || fileIdIdx === -1 || fileMimeIdx === -1) return [];

    const candidates = [];
    for (let r = 1; r < values.length; r++) {
        const row = values[r];
        if (statusIdx !== -1 && !isRowActive_(row[statusIdx])) continue;
        if (String(row[boardIdIdx] || "").trim() !== targetBid) continue;
        const isPending = approvalIdx !== -1 && normalizePostApproval_(row[approvalIdx]) === "Pending";
        if (isPending) continue;
        const topicName = topicIdx !== -1 ? normalizeSheetText_(row[topicIdx]) : "";
        if (hiddenTopics[topicName]) continue;
        const fid = normalizeSheetText_(row[fileIdIdx]);
        const mime = normalizeSheetText_(row[fileMimeIdx]);
        if (!fid || !isCoverImageMime_(mime)) continue;
        const tsMs = timestampIdx !== -1 ? parseSheetTimestampMs_(row[timestampIdx]) : 0;
        candidates.push({ fileId: fid, tsMs: tsMs, row: r });
    }

    candidates.sort(function (a, b) {
        if (b.tsMs !== a.tsMs) return b.tsMs - a.tsMs;
        return b.row - a.row;
    });

    const seen = {};
    const result = [];
    for (let i = 0; i < candidates.length; i++) {
        const c = candidates[i];
        if (seen[c.fileId]) continue;
        seen[c.fileId] = true;
        result.push({
            fileId: c.fileId,
            thumbUrl: buildDriveCoverThumbUrl_(c.fileId, 320),
            timestamp: c.tsMs > 0 ? new Date(c.tsMs).toISOString() : ""
        });
    }
    return result;
}

/**
 * [2026-11-29] D-B9 대표 이미지 설정값 검증.
 * 허용: ""/"auto", "none", 이 보드의 표지 업로드 파일 ID, 이 보드의 적격 이미지 글 File_ID.
 * 다른 보드 글 이미지나 임의 Drive 파일 ID는 INVALID_INPUT으로 거부한다.
 */
function validateBoardCoverInput_(boardId, rawCover, boardRow) {
    if (typeof rawCover !== "string") {
        return { ok: false, code: "INVALID_INPUT", message: "대표 이미지 설정 형식이 올바르지 않습니다." };
    }
    const trimmed = rawCover.trim();
    const lower = trimmed.toLowerCase();
    if (trimmed === "" || lower === "auto") {
        return { ok: true, sheetValue: "", setting: "auto", source: "auto" };
    }
    if (lower === "none") {
        return { ok: true, sheetValue: "none", setting: "none", source: "none" };
    }
    if (trimmed.length > 200 || /[\s,\r\n<>"]/.test(trimmed)) {
        return { ok: false, code: "INVALID_INPUT", message: "이 프로젝트에서 사용할 수 없는 대표 이미지입니다." };
    }

    const uploadedIds = parseCoverUploadIdList_(boardRow && boardRow.Board_Cover_File_IDs);
    if (uploadedIds.indexOf(trimmed) !== -1) {
        return { ok: true, sheetValue: trimmed, setting: trimmed, source: "upload" };
    }

    const postPhotos = listEligibleBoardCoverPhotos_(boardId);
    for (let i = 0; i < postPhotos.length; i++) {
        if (postPhotos[i].fileId === trimmed) {
            return { ok: true, sheetValue: trimmed, setting: trimmed, source: "post" };
        }
    }

    return { ok: false, code: "INVALID_INPUT", message: "이 프로젝트에서 사용할 수 없는 대표 이미지입니다." };
}

function resolveBoardCoverForLobby_(boardRow, countEntry) {
    const rawSetting = normalizeBoardCoverSetting_(boardRow && boardRow.Board_Cover);
    const uploadIds = parseCoverUploadIdList_(boardRow && boardRow.Board_Cover_File_IDs);
    const autoId = (countEntry && countEntry.autoCoverFileId) ? countEntry.autoCoverFileId : null;

    if (rawSetting === "none") {
        return { setting: "none", source: "none", fileId: null, thumbUrl: null, autoFileId: autoId };
    }
    if (rawSetting !== "auto") {
        if (uploadIds.indexOf(rawSetting) !== -1) {
            return {
                setting: rawSetting,
                source: "upload",
                fileId: rawSetting,
                thumbUrl: buildDriveCoverThumbUrl_(rawSetting, 640),
                autoFileId: autoId
            };
        }
        if (countEntry && countEntry.selectedCoverValid) {
            return {
                setting: rawSetting,
                source: "post",
                fileId: rawSetting,
                thumbUrl: buildDriveCoverThumbUrl_(rawSetting, 640),
                autoFileId: autoId
            };
        }
        // 지정했던 글 이미지가 삭제·숨김·승인 취소된 경우 최근 적격 사진(또는 색 띠)으로 자동 대체
        return {
            setting: "auto",
            source: "auto",
            fileId: autoId,
            thumbUrl: autoId ? buildDriveCoverThumbUrl_(autoId, 640) : null,
            autoFileId: autoId
        };
    }
    return {
        setting: "auto",
        source: "auto",
        fileId: autoId,
        thumbUrl: autoId ? buildDriveCoverThumbUrl_(autoId, 640) : null,
        autoFileId: autoId
    };
}

/**
 * 게시글 Approval 정규화 (빈 칸 = Approved, Pending만 대기).
 */
function normalizePostApproval_(raw) {
    return normalizeSheetText_(raw).toLowerCase() === "pending" ? "Pending" : "Approved";
}

/** [v1.20.3] 주제 변경 표시(주제를 만들거나 지우거나 바꿀 때마다 새 값). 없으면 "". */
function readTopicsEpoch_() {
    try { return String(CacheService.getScriptCache().get(TOPICS_META_EPOCH_KEY) || ""); } catch (e) { return ""; }
}

function invalidateTopicsMetaCache_() {
    bumpCacheEpoch_(TOPICS_META_EPOCH_KEY, TOPICS_META_CACHE_KEY);
    invalidateLobbyCountsCache_();
}

/**
 * 활성 주제 숨김 메타 캐시 (TTL 60초 + 에포크 검증).
 * 6시간 원본 캐시와 분리해 onEdit 없는 Topics.Is_Hidden 변경도 60초 안에 반영한다.
 */
function readTopicsMeta_() {
    const cache = CacheService.getScriptCache();
    const epInfo = ensureCacheEpoch_(TOPICS_META_EPOCH_KEY);
    const epochBefore = epInfo.epoch;
    if (!epInfo.created) {
        const cachedRaw = cache.get(TOPICS_META_CACHE_KEY);
        if (cachedRaw) {
            try {
                const parsed = JSON.parse(cachedRaw);
                if (parsed && parsed.epoch === epochBefore && Array.isArray(parsed.rows)) {
                    return parsed.rows;
                }
            } catch (e) {}
        }
    }

    const tSheet = getSheet_("Topics");
    const rows = [];
    if (tSheet) {
        const rawRows = getSheetDataAsObjects_(tSheet);
        for (let i = 0; i < rawRows.length; i++) {
            if (!isRowActive_(rawRows[i].Status)) continue;
            const bid = String(rawRows[i].Board_ID || "").trim();
            const tName = normalizeSheetText_(rawRows[i].Topic_Name);
            if (!bid) continue;
            rows.push({
                Board_ID: bid,
                Topic_Name: tName,
                Is_Hidden: normalizeSheetText_(rawRows[i].Is_Hidden).toUpperCase() === "TRUE"
            });
        }
    }
    const jsonString = JSON.stringify({ epoch: epochBefore, rows: rows });
    if (cache.get(TOPICS_META_EPOCH_KEY) === epochBefore) {
        putCacheIfUnderLimit_(cache, TOPICS_META_CACHE_KEY, jsonString, TOPICS_META_CACHE_TTL_SEC);
    }
    return rows;
}

/**
 * 특정 보드에서 숨겨진(Is_Hidden=TRUE) 활성 주제 이름 집합을 반환한다(TTL 60초 메타 기준).
 */
function getHiddenTopicSetForBoard_(boardId) {
    const targetId = String(boardId || "").trim();
    const hiddenSet = {};
    if (!targetId) return hiddenSet;
    const rows = readTopicsMeta_();
    for (let i = 0; i < rows.length; i++) {
        if (rows[i].Board_ID === targetId && rows[i].Is_Hidden) {
            hiddenSet[rows[i].Topic_Name] = true;
        }
    }
    return hiddenSet;
}

function invalidatePostsMetaCache_() {
    bumpCacheEpoch_(POSTS_META_EPOCH_KEY, POSTS_META_CACHE_KEY);
    invalidateLobbyCountsCache_();
}

function invalidateLobbyCountsCache_() {
    bumpCacheEpoch_(LOBBY_COUNTS_EPOCH_KEY, LOBBY_COUNTS_CACHE_KEY);
}

const LOBBY_RECENT_TIMES_MAX = 20;

function parseSheetTimestampMs_(val) {
    if (val instanceof Date) {
        const t = val.getTime();
        return isNaN(t) ? 0 : t;
    }
    if (typeof val === "number" && isFinite(val)) return val;
    const s = normalizeSheetText_(val);
    if (!s) return 0;
    const t = new Date(s).getTime();
    return isNaN(t) ? 0 : t;
}

/**
 * [2026-11-29] D-B6/D-B8 로비 보드별 글 수·모둠 수·승인 대기·최근 활동 시각 집계 캐시 (TTL 60초 + 에포크 검증).
 * Topics(readTopicsMeta_)와 Posts 시트를 각각 한 번씩만 읽어 보드별 교사/공개 집계를 생성한다.
 * - 삭제(soft delete) 행은 제외한다.
 * - 승인 대기(Pending) 글과 숨긴 모둠(Is_Hidden=TRUE)의 글·모둠은 교사 집계(admin*)에만 포함한다.
 * - 게시글 제목·본문·작성자는 로비 집계·캐시·응답에 포함하지 않는다.
 * - recentPostTimes는 최신순 최대 20개 epoch ms 배열로 유지한다.
 */
function readLobbyBoardCounts_(optBoardsMeta) {
    const cache = CacheService.getScriptCache();
    const epInfo = ensureCacheEpoch_(LOBBY_COUNTS_EPOCH_KEY);
    const epochBefore = epInfo.epoch;
    if (!epInfo.created) {
        const cachedRaw = cache.get(LOBBY_COUNTS_CACHE_KEY);
        if (cachedRaw) {
            try {
                const parsed = JSON.parse(cachedRaw);
                if (parsed && parsed.epoch === epochBefore && parsed.counts && typeof parsed.counts === "object") {
                    return parsed.counts;
                }
            } catch (e) {}
        }
    }

    const counts = {};
    const hiddenTopicsByBoard = {};
    const desiredPostCoverByBoard = {};
    const boardsMetaForCover = Array.isArray(optBoardsMeta) ? optBoardsMeta : readBoardsMeta_();
    for (let i = 0; i < boardsMetaForCover.length; i++) {
        const bm = boardsMetaForCover[i];
        const bid = String(bm.Board_ID || "").trim();
        if (!bid) continue;
        const setting = normalizeBoardCoverSetting_(bm.Board_Cover);
        if (setting !== "auto" && setting !== "none") {
            const upIds = parseCoverUploadIdList_(bm.Board_Cover_File_IDs);
            if (upIds.indexOf(setting) === -1) {
                desiredPostCoverByBoard[bid] = setting;
            }
        }
    }
    const ensureEntry = function (bid) {
        if (!counts[bid]) {
            counts[bid] = {
                adminPosts: 0,
                publicPosts: 0,
                adminTopics: 0,
                publicTopics: 0,
                pendingCount: 0,
                adminLatestTs: 0,
                publicLatestTs: 0,
                adminTimes: [],
                publicTimes: [],
                autoCoverFileId: "",
                _autoCoverTs: -1,
                _autoCoverRow: -1,
                selectedCoverValid: false
            };
        }
        return counts[bid];
    };

    perfLap_("countsCacheMiss");
    const topicRows = readTopicsMeta_();
    perfLap_("countsTopics");
    for (let i = 0; i < topicRows.length; i++) {
        const t = topicRows[i];
        const bid = String(t.Board_ID || "").trim();
        if (!bid) continue;
        const entry = ensureEntry(bid);
        entry.adminTopics += 1;
        if (t.Is_Hidden) {
            if (!hiddenTopicsByBoard[bid]) hiddenTopicsByBoard[bid] = {};
            hiddenTopicsByBoard[bid][t.Topic_Name] = true;
        } else {
            entry.publicTopics += 1;
        }
    }

    const pSheet = contentSheet_("Posts", CONTENT_ALL_BOARDS_);
    if (pSheet && pSheet.getLastRow() > 1) {
        const values = pSheet.getDataRange().getValues();
        perfLap_("countsPostsRead");
        if (values.length > 1) {
            const headers = values[0];
            const boardIdIdx = headers.indexOf("Board_ID");
            const topicIdx = headers.indexOf("Topic");
            const fileIdIdx = headers.indexOf("File_ID");
            const fileMimeIdx = headers.indexOf("File_MimeType");
            const timestampIdx = headers.indexOf("Timestamp");
            const statusIdx = headers.indexOf("Status");
            const approvalIdx = headers.indexOf("Approval");
            if (boardIdIdx !== -1) {
                for (let r = 1; r < values.length; r++) {
                    const row = values[r];
                    if (statusIdx !== -1 && !isRowActive_(row[statusIdx])) continue;
                    const bid = String(row[boardIdIdx] || "").trim();
                    if (!bid) continue;
                    const entry = ensureEntry(bid);
                    entry.adminPosts += 1;
                    const isPending = approvalIdx !== -1 && normalizePostApproval_(row[approvalIdx]) === "Pending";
                    if (isPending) {
                        entry.pendingCount += 1;
                    }
                    const topicName = topicIdx !== -1 ? normalizeSheetText_(row[topicIdx]) : "";
                    const hiddenMap = hiddenTopicsByBoard[bid];
                    const isTopicHidden = Boolean(hiddenMap && hiddenMap[topicName]);
                    const tsMs = timestampIdx !== -1 ? parseSheetTimestampMs_(row[timestampIdx]) : 0;

                    if (tsMs > entry.adminLatestTs) {
                        entry.adminLatestTs = tsMs;
                    }
                    if (tsMs > 0) {
                        entry.adminTimes.push(tsMs);
                    }

                    if (!isPending && !isTopicHidden) {
                        entry.publicPosts += 1;
                        if (tsMs > entry.publicLatestTs) {
                            entry.publicLatestTs = tsMs;
                        }
                        if (tsMs > 0) {
                            entry.publicTimes.push(tsMs);
                        }
                        if (fileIdIdx !== -1 && fileMimeIdx !== -1) {
                            const fid = normalizeSheetText_(row[fileIdIdx]);
                            const mime = normalizeSheetText_(row[fileMimeIdx]);
                            if (fid && isCoverImageMime_(mime)) {
                                if (tsMs > entry._autoCoverTs || (tsMs === entry._autoCoverTs && r > entry._autoCoverRow)) {
                                    entry.autoCoverFileId = fid;
                                    entry._autoCoverTs = tsMs;
                                    entry._autoCoverRow = r;
                                }
                                if (desiredPostCoverByBoard[bid] && desiredPostCoverByBoard[bid] === fid) {
                                    entry.selectedCoverValid = true;
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    const boardKeys = Object.keys(counts);
    for (let i = 0; i < boardKeys.length; i++) {
        const entry = counts[boardKeys[i]];
        delete entry._autoCoverTs;
        delete entry._autoCoverRow;
        entry.adminTimes.sort(function (a, b) { return b - a; });
        if (entry.adminTimes.length > LOBBY_RECENT_TIMES_MAX) {
            entry.adminTimes = entry.adminTimes.slice(0, LOBBY_RECENT_TIMES_MAX);
        }
        entry.publicTimes.sort(function (a, b) { return b - a; });
        if (entry.publicTimes.length > LOBBY_RECENT_TIMES_MAX) {
            entry.publicTimes = entry.publicTimes.slice(0, LOBBY_RECENT_TIMES_MAX);
        }
    }

    const jsonString = JSON.stringify({ epoch: epochBefore, counts: counts });
    if (cache.get(LOBBY_COUNTS_EPOCH_KEY) === epochBefore) {
        putCacheIfUnderLimit_(cache, LOBBY_COUNTS_CACHE_KEY, jsonString, LOBBY_COUNTS_CACHE_TTL_SEC);
    }
    return counts;
}

/**
 * 활성 게시글 중 승인 대기(Pending) 상태인 Post_ID 집합 캐시 (TTL 60초 + 에포크 검증).
 * 6시간 원본 캐시와 분리해 onEdit 없는 Posts.Approval 변경도 60초 안에 반영한다.
 */
function readPendingPostIdSet_() {
    const cache = CacheService.getScriptCache();
    const epInfo = ensureCacheEpoch_(POSTS_META_EPOCH_KEY);
    const epochBefore = epInfo.epoch;
    if (!epInfo.created) {
        const cachedRaw = cache.get(POSTS_META_CACHE_KEY);
        if (cachedRaw) {
            try {
                const parsed = JSON.parse(cachedRaw);
                if (parsed && parsed.epoch === epochBefore && parsed.pending && typeof parsed.pending === "object") {
                    return parsed.pending;
                }
            } catch (e) {}
        }
    }

    const pSheet = contentSheet_("Posts", CONTENT_ALL_BOARDS_);
    const pending = {};
    if (pSheet) {
        const rawRows = getSheetDataAsObjects_(pSheet);
        for (let i = 0; i < rawRows.length; i++) {
            if (!isRowActive_(rawRows[i].Status)) continue;
            if (normalizePostApproval_(rawRows[i].Approval) === "Pending") {
                const pid = String(rawRows[i].Post_ID || "").trim();
                if (pid) pending[pid] = true;
            }
        }
    }
    const jsonString = JSON.stringify({ epoch: epochBefore, pending: pending });
    if (cache.get(POSTS_META_EPOCH_KEY) === epochBefore) {
        putCacheIfUnderLimit_(cache, POSTS_META_CACHE_KEY, jsonString, POSTS_META_CACHE_TTL_SEC);
    }
    return pending;
}

function normalizePermissionLevel_(raw, fallback) {
    const val = normalizeSheetText_(raw).toLowerCase();
    if (val === "viewer") return "Viewer";
    if (val === "editor") return "Editor";
    return fallback !== undefined ? fallback : "Editor";
}

function invalidateBoardPermissionsCache_() {
    bumpCacheEpoch_(BOARD_PERMS_EPOCH_KEY, BOARD_PERMS_CACHE_KEY);
}

/**
 * Board_Permissions 캐시 조회 (TTL 60초, 에포크 검증).
 * onEdit(Board_Permissions) 및 updateBoardPermissions에서 에포크를 교체해 즉시 반영하며,
 * onEdit가 없는 시트 직접 변경도 최대 60초 내에 반영된다.
 */
function readBoardPermissionsCached_() {
    const cache = CacheService.getScriptCache();
    const epInfo = ensureCacheEpoch_(BOARD_PERMS_EPOCH_KEY);
    const epochBefore = epInfo.epoch;
    if (!epInfo.created) {
        const cachedRaw = cache.get(BOARD_PERMS_CACHE_KEY);
        if (cachedRaw) {
            try {
                const parsed = JSON.parse(cachedRaw);
                if (parsed && parsed.epoch === epochBefore && Array.isArray(parsed.rows)) {
                    return parsed.rows;
                }
            } catch (e) {}
        }
    }

    const permSheet = getSheet_("Board_Permissions");
    const rows = [];
    if (permSheet) {
        const rawRows = getSheetDataAsObjects_(permSheet);
        for (let i = 0; i < rawRows.length; i++) {
            const bid = String(rawRows[i].Board_ID || "").trim();
            const uid = String(rawRows[i].User_ID || "").trim();
            if (!bid || !uid) continue;
            rows.push({
                Board_ID: bid,
                User_ID: uid,
                Permission_Level: normalizeSheetText_(rawRows[i].Permission_Level)
            });
        }
    }
    const jsonString = JSON.stringify({ epoch: epochBefore, rows: rows });
    if (cache.get(BOARD_PERMS_EPOCH_KEY) === epochBefore) {
        putCacheIfUnderLimit_(cache, BOARD_PERMS_CACHE_KEY, jsonString, BOARD_PERMS_CACHE_TTL_SEC);
    }
    return rows;
}

/**
 * 특정 보드에서 학생의 실효 권한(Editor | Viewer)을 반환한다.
 * 따로 정한 학생(Board_Permissions) → 이 프로젝트의 학생 권한(Boards.Student_Permission) → Settings.Default_Permission_Level(기본 Editor) 순서로 따른다.
 */
function getEffectiveStudentPermission_(boardId, userId, settings, boardMeta) {
    const targetBoard = String(boardId || "").trim();
    const targetUser = String(userId || "").trim();
    const defaultLevel = normalizePermissionLevel_(boardMeta && boardMeta.Student_Permission,
        normalizePermissionLevel_(settings && settings.Default_Permission_Level, "Editor"));
    if (!targetBoard || !targetUser) return defaultLevel;

    const rows = readBoardPermissionsCached_();
    let matchedLevel = null;
    for (let i = 0; i < rows.length; i++) {
        if (rows[i].Board_ID === targetBoard && rows[i].User_ID === targetUser) {
            matchedLevel = rows[i].Permission_Level;
        }
    }
    if (matchedLevel !== null && matchedLevel !== "") {
        return normalizePermissionLevel_(matchedLevel, defaultLevel);
    }
    return defaultLevel;
}

/**
 * [v1.24.0] 참여 방식. Allow_Student_Signup이 TRUE면 로그인해야 글을 쓰고, Allow_Self_Register가 FALSE면 교사가 등록한 학생만 로그인한다.
 * Allow_Self_Register 줄이 없으면(기존 사본) 전처럼 스스로 가입할 수 있다.
 */
function isSelfRegisterAllowed_(settings) {
    return normalizeSheetText_(settings && settings.Allow_Self_Register).toUpperCase() !== "FALSE";
}

/**
 * [v1.24.0] 학생 로비 끄기. Student_Lobby가 FALSE면 학생·손님에게 프로젝트 목록을 보내지 않는다(링크로는 열린다). 줄이 없으면 켜짐.
 */
function isStudentLobbyOff_(settings) {
    return normalizeSheetText_(settings && settings.Student_Lobby).toUpperCase() === "FALSE";
}

function buildSafeSettingsFromRaw_(rawSettings) {
    const src = rawSettings || {};
    return {
        App_Title: normalizeLobbyHeaderText_(src.App_Title) || "모아폴리오",
        App_Subtitle: normalizeLobbyHeaderText_(src.App_Subtitle),
        Is_Global_Frozen: src.Is_Global_Frozen || "FALSE",
        Allow_Student_Signup: src.Allow_Student_Signup || "FALSE",
        Allow_Self_Register: isSelfRegisterAllowed_(src) ? "TRUE" : "FALSE",
        Student_Lobby: isStudentLobbyOff_(src) ? "FALSE" : "TRUE",
        Default_Permission_Level: normalizePermissionLevel_(src.Default_Permission_Level, "Editor"),
        Is_View_Password_Set: normalizeSheetText_(src.View_Password) !== "" ? "TRUE" : "FALSE",
        Upload_Progress_Mode: src.Upload_Progress_Mode || "BOTTOM_RIGHT",
        Masonry_Layout_Mode: src.Masonry_Layout_Mode || "MASONRY",
        Lobby_Layout: normalizeLobbyLayout_(src.Lobby_Layout)
    };
}

/**
 * 암호 세대 번호 동기화.
 * PropertiesService의 SECRET_STATE_<key> = { gen, fp }를 유지하며,
 * 현재 평문 지문이 저장된 fp와 다르면 잠금 안에서 gen을 1 올리고 fp를 갱신합니다.
 */
function syncSecretGeneration_(key, currentPlaintext) {
    const keyStr = String(key || "").trim();
    const propKey = "SECRET_STATE_" + keyStr;
    const currentFp = computeFingerprint_(normalizeSheetText_(currentPlaintext));
    const props = PropertiesService.getScriptProperties();

    const readState = function () {
        const raw = props.getProperty(propKey);
        if (!raw) return null;
        try {
            return JSON.parse(raw);
        } catch (e) {
            return null;
        }
    };

    const existing = readState();
    if (existing && existing.fp === currentFp && typeof existing.gen === "number") {
        return existing.gen;
    }

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(10000)) {
        throw new Error("LOCK_BUSY: 서버가 혼잡하여 보안 세대를 갱신하지 못했습니다.");
    }
    let finalState;
    try {
        const latest = readState();
        if (latest && latest.fp === currentFp && typeof latest.gen === "number") {
            finalState = latest;
        } else {
            const nextGen = latest ? (Number(latest.gen) || 0) + 1 : 1;
            finalState = { gen: nextGen, fp: currentFp };
            props.setProperty(propKey, JSON.stringify(finalState));
            if (keyStr.indexOf("BOARD_") === 0) {
                invalidateBoardGenCache_(keyStr.substring(6));
            } else if (keyStr.indexOf("JOIN_") === 0) {
                invalidateJoinGenCache_(keyStr.substring(5));
            } else {
                invalidateSettingsCache_();
            }
        }
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }
    return finalState.gen;
}

/**
 * Settings와 ADMIN·VIEW 세대 번호를 60초 캐시(에포크 검증)와 함께 반환합니다.
 * 캐시 미스 시 시트에서 설정을 읽고 syncSecretGeneration_("ADMIN"/"VIEW", ...)으로 세대를 동기화합니다.
 */
function getSettingsWithAuthState_() {
    const cache = CacheService.getScriptCache();
    const epInfo = ensureCacheEpoch_(SETTINGS_EPOCH_KEY);
    const epochBefore = epInfo.epoch;
    if (!epInfo.created) {
        const cachedRaw = cache.get(SETTINGS_CACHE_KEY);
        if (cachedRaw) {
            try {
                const parsed = JSON.parse(cachedRaw);
                if (parsed && parsed.epoch === epochBefore && typeof parsed.adminGen === "number" && typeof parsed.viewGen === "number") {
                    return parsed;
                }
            } catch (e) {}
        }
    }

    const settings = getAppSettings_();
    const adminPw = normalizeSheetText_(settings.Admin_Password);
    const viewPw = normalizeSheetText_(settings.View_Password);
    const adminGen = syncSecretGeneration_("ADMIN", adminPw);
    const viewGen = syncSecretGeneration_("VIEW", viewPw);
    const bundle = { epoch: epochBefore, settings: settings, adminGen: adminGen, viewGen: viewGen };
    if (cache.get(SETTINGS_EPOCH_KEY) === epochBefore) {
        try {
            cache.put(SETTINGS_CACHE_KEY, JSON.stringify(bundle), SETTINGS_CACHE_TTL_SEC);
        } catch (e) {}
    }
    return bundle;
}

/**
 * 보드 암호 세대 번호를 60초 캐시(에포크 검증)와 함께 반환합니다.
 * 캐시 미스(또는 암호 값 변동) 시 syncSecretGeneration_("BOARD_<boardId>", pw)로 동기화합니다.
 */
function getBoardPasswordGen_(boardId, currentBoardPassword) {
    const id = String(boardId || "").trim();
    const pw = normalizeSheetText_(currentBoardPassword);
    const cache = CacheService.getScriptCache();
    const epochKey = BOARD_GEN_EPOCH_PREFIX + id;
    const cacheKey = BOARD_GEN_CACHE_PREFIX + id;
    const epInfo = ensureCacheEpoch_(epochKey);
    const epochBefore = epInfo.epoch;

    if (!epInfo.created) {
        const cachedRaw = cache.get(cacheKey);
        if (cachedRaw) {
            try {
                const parsed = JSON.parse(cachedRaw);
                if (parsed && parsed.epoch === epochBefore && typeof parsed.gen === "number" && parsed.pw === pw) {
                    return parsed.gen;
                }
            } catch (e) {}
        }
    }

    const gen = syncSecretGeneration_("BOARD_" + id, pw);
    if (cache.get(epochKey) === epochBefore) {
        try {
            cache.put(cacheKey, JSON.stringify({ epoch: epochBefore, gen: gen, pw: pw }), BOARD_GEN_CACHE_TTL_SEC);
        } catch (e) {}
    }
    return gen;
}

/**
 * Users 캐시 무효화 및 조회 (TTL 60초).
 */
function invalidateUsersCache_() {
    try {
        CacheService.getScriptCache().remove(USERS_CACHE_KEY);
    } catch (e) {}
}

function getUsersCached_() {
    const cache = CacheService.getScriptCache();
    const cachedRaw = cache.get(USERS_CACHE_KEY);
    if (cachedRaw) {
        try {
            return JSON.parse(cachedRaw);
        } catch (e) {}
    }

    const sheet = getSheet_("Users");
    const list = [];
    if (sheet) {
        const values = sheet.getDataRange().getValues();
        if (values.length > 1) {
            const headers = values[0];
            const idIdx = headers.indexOf("User_ID");
            const nameIdx = headers.indexOf("User_Name");
            const pwIdx = headers.indexOf("Password");
            const roleIdx = headers.indexOf("Role");
            const statusIdx = headers.indexOf("Status");
            for (let i = 1; i < values.length; i++) {
                if (statusIdx !== -1 && isRowDeleted_(values[i][statusIdx])) continue;
                const uid = idIdx !== -1 ? normalizeSheetText_(values[i][idIdx]) : "";
                if (!uid) continue;
                const rawPw = pwIdx !== -1 ? normalizeSheetText_(values[i][pwIdx]) : "";
                // 평문 임시 비밀번호 및 pbkdf 해시는 CacheService에 저장하지 않고 검증용 지문(pwFp)만 저장한다.
                list.push({
                    userId: uid,
                    userName: nameIdx !== -1 ? normalizeSheetText_(values[i][nameIdx]) : "",
                    pwFp: computeFingerprint_(rawPw),
                    role: roleIdx !== -1 ? normalizeSheetText_(values[i][roleIdx]) : ""
                });
            }
        }
    }
    try {
        cache.put(USERS_CACHE_KEY, JSON.stringify(list), USERS_CACHE_TTL_SEC);
    } catch (e) {}
    return list;
}

/**
 * 표준 PBKDF2-HMAC-SHA256 (RFC 8018, 1블록 32바이트 출력).
 * U1 = HMAC(P, S || INT(1))
 * Ui = HMAC(P, U_{i-1})
 * T  = U1 XOR U2 XOR ... XOR Uc
 * GAS Utilities.computeHmacSha256Signature(Byte[], Byte[]) 바이트 배열 오버로드를 사용하며
 * 모든 바이트를 signed byte (-128..127) 범위로 유지한다.
 */
function pbkdf2HmacSha256Bytes_(passwordBytes, saltBytes, iterations) {
    const saltBlock = saltBytes.concat([0, 0, 0, 1]);
    let u = Utilities.computeHmacSha256Signature(saltBlock, passwordBytes);
    const t = u.slice();
    for (let i = 1; i < iterations; i++) {
        u = Utilities.computeHmacSha256Signature(u, passwordBytes);
        for (let j = 0; j < t.length; j++) {
            t[j] = ((t[j] ^ u[j]) << 24) >> 24;
        }
    }
    return t;
}

function pbkdf2HmacSha256Hex_(passwordBytes, saltBytes, iterations) {
    return bytesToHex_(pbkdf2HmacSha256Bytes_(passwordBytes, saltBytes, iterations));
}

/**
 * 학생 비밀번호와 서버 비밀값(AUTH_SECRET) pepper 결합:
 * P = HMAC-SHA256(key = AUTH_SECRET, value = plainText) (32바이트 signed byte[])
 */
function computePepperedPasswordBytes_(plainText) {
    const plainBytes = stringToUtf8Bytes_(String(plainText));
    const secretBytes = stringToUtf8Bytes_(getAuthSecret_());
    return Utilities.computeHmacSha256Signature(plainBytes, secretBytes);
}

/**
 * PBKDF2-HMAC-SHA256 방식 학생 비밀번호 해시 및 검증.
 * 형식: pbkdf$<반복수>$<솔트>$<해시>
 */
function deriveStudentPasswordHex_(plainText, salt, iterations) {
    const pBytes = computePepperedPasswordBytes_(plainText);
    const sBytes = stringToUtf8Bytes_(String(salt));
    return pbkdf2HmacSha256Hex_(pBytes, sBytes, iterations);
}

function hashStudentPassword_(plainText, salt, iterations) {
    const useSalt = salt || Utilities.getUuid().replace(/-/g, "").substring(0, 16);
    const useIter = iterations || PBKDF2_ITERATIONS;
    const hashHex = deriveStudentPasswordHex_(plainText, useSalt, useIter);
    return "pbkdf$" + useIter + "$" + useSalt + "$" + hashHex;
}

function isHashedStudentPassword_(storedValue) {
    const str = normalizeSheetText_(storedValue);
    if (!str.startsWith("pbkdf$")) return false;
    const parts = str.split("$");
    return parts.length === 4 && Number(parts[1]) >= 1 && parts[2].length > 0 && parts[3].length > 0;
}

function parseStudentPasswordHashIterations_(storedValue) {
    if (!isHashedStudentPassword_(storedValue)) return 0;
    const parts = normalizeSheetText_(storedValue).split("$");
    const iter = Number(parts[1]);
    return Number.isFinite(iter) && iter >= 1 ? iter : 0;
}

function verifyHashedStudentPassword_(plainText, storedHash) {
    const str = normalizeSheetText_(storedHash);
    const parts = str.split("$");
    if (parts.length !== 4 || parts[0] !== "pbkdf") return false;
    const iter = Number(parts[1]);
    const salt = parts[2];
    const expectedHash = parts[3];
    if (!iter || iter < 1 || iter > 100000 || !salt || !expectedHash) return false;
    const actualHash = deriveStudentPasswordHex_(plainText, salt, iter);
    return constantTimeEquals_(actualHash, expectedHash);
}

/**
 * 로그인·암호 확인 시도 제한 (CacheService 기반, 기본 5분에 5회).
 */
function checkRateLimit_(key, maxAttempts, windowSec) {
    const limitMax = maxAttempts || RATE_LIMIT_MAX;
    const cache = CacheService.getScriptCache();
    const raw = cache.get(key);
    if (!raw) return { allowed: true, count: 0, retryAfterSec: 0 };
    try {
        const entry = JSON.parse(raw);
        const now = Date.now();
        if (entry.resetAt && now >= entry.resetAt) {
            cache.remove(key);
            return { allowed: true, count: 0, retryAfterSec: 0 };
        }
        if ((Number(entry.count) || 0) >= limitMax) {
            const remaining = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
            return { allowed: false, count: entry.count, retryAfterSec: remaining };
        }
        return { allowed: true, count: Number(entry.count) || 0, retryAfterSec: 0 };
    } catch (e) {
        return { allowed: true, count: 0, retryAfterSec: 0 };
    }
}

function recordRateLimitFailure_(key, windowSec) {
    const win = windowSec || RATE_LIMIT_WINDOW_SEC;
    const cache = CacheService.getScriptCache();
    const now = Date.now();
    let entry = null;
    const raw = cache.get(key);
    if (raw) {
        try { entry = JSON.parse(raw); } catch (e) { entry = null; }
    }
    if (!entry || !entry.resetAt || now >= entry.resetAt) {
        entry = { count: 1, resetAt: now + win * 1000 };
    } else {
        entry.count = (Number(entry.count) || 0) + 1;
    }
    const ttl = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
    try {
        cache.put(key, JSON.stringify(entry), ttl);
    } catch (e) {}
    return entry;
}

/** 접속한 사람을 가리는 값. 세션이 없으면 한 칸을 함께 쓴다. */
function rateLimitPersonKey_(session) {
    const id = session && (session.guestId || (session.identity && session.identity.userId));
    return id ? String(id) : "ANON";
}

/** 사람별 제한(5회)과 전체 상한을 함께 본다. 하나라도 넘었으면 막는다. */
function checkSharedRateLimit_(baseKey, person, sharedMax) {
    const own = checkRateLimit_(baseKey + "|" + person, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_SEC);
    if (!own.allowed) return own;
    return checkRateLimit_(baseKey, sharedMax, RATE_LIMIT_WINDOW_SEC);
}

function recordSharedRateLimitFailure_(baseKey, person) {
    recordRateLimitFailure_(baseKey + "|" + person, RATE_LIMIT_WINDOW_SEC);
    recordRateLimitFailure_(baseKey, RATE_LIMIT_WINDOW_SEC);
}

function clearRateLimit_(key) {
    try {
        CacheService.getScriptCache().remove(key);
    } catch (e) {}
}

/**
 * 세션 CRUD 및 신원 전환(rotateSession).
 * 저장 키: SESS_<token>, TTL 21600초.
 */
/** [v1.19.1] 로그인·로그아웃으로 바뀐 옛 세션 표시. 이 표시가 있으면 같은 번호가 다시 저장돼도 쓰지 않는다. */
const SESSION_REVOKED_PREFIX_ = "SESS_REVOKED_";

function readSession_(token) {
    const t = String(token || "").trim();
    if (!t) return null;
    const cache = CacheService.getScriptCache();
    const key = "SESS_" + t;
    const revokedKey = SESSION_REVOKED_PREFIX_ + t;
    let raw = null;
    if (typeof cache.getAll === "function") {
        const got = cache.getAll([key, revokedKey]) || {};
        if (got[revokedKey]) return null;
        raw = got[key] || null;
    } else {
        if (cache.get(revokedKey)) return null;
        raw = cache.get(key);
    }
    if (!raw) return null;
    try {
        return JSON.parse(raw);
    } catch (e) {
        return null;
    }
}

function saveSession_(token, sessionObj) {
    CacheService.getScriptCache().put("SESS_" + token, JSON.stringify(sessionObj), SESSION_TTL_SEC);
}

function deleteSession_(token) {
    const t = String(token || "").trim();
    if (!t) return;
    const cache = CacheService.getScriptCache();
    // [v1.19.1] 표시를 먼저 남긴다: 잠금 없이 바꾸므로, 동시에 돌던 다른 요청이 옛 세션을 다시 저장해도 되살아나지 않는다.
    try {
        cache.put(SESSION_REVOKED_PREFIX_ + t, "1", SESSION_TTL_SEC);
    } catch (e) {}
    try {
        cache.remove("SESS_" + t);
    } catch (e) {}
}

/**
 * 신원이 바뀌는 모든 경우(관리자 로그인, 학생 로그인, 학생<->관리자 전환, 로그아웃)에 호출합니다.
 * 옛 세션을 삭제하고 새 세션 토큰을 발급합니다.
 * 로그인(clearGrants 미지정) 시 view/boards grant는 유지하고, 로그아웃(clearGrants: true) 시 모두 버립니다.
 * admin grant는 새 신원이 관리자일 때만 부여합니다.
 */
function rotateSessionNoLock_(oldToken, newIdentity, extraGrants, guestIdOverride, options) {
    const oldSession = oldToken ? readSession_(oldToken) : null;
    if (oldToken) {
        deleteSession_(oldToken);
    }

    const clearGrants = Boolean(options && options.clearGrants);
    const carriedGrants = {};
    if (!clearGrants && oldSession && oldSession.grants) {
        if (oldSession.grants.view) carriedGrants.view = oldSession.grants.view;
        if (oldSession.grants.boards) carriedGrants.boards = oldSession.grants.boards;
        if (oldSession.grants.join) carriedGrants.join = oldSession.grants.join;
    }
    if (newIdentity.kind === "admin" && extraGrants && extraGrants.admin) {
        carriedGrants.admin = extraGrants.admin;
    }

    const preservedGuestId = guestIdOverride ||
        (oldSession && oldSession.guestId) ||
        (newIdentity.kind === "guest" ? newIdentity.userId : null);

    const newToken = Utilities.getUuid();
    const sessionObj = {
        identity: newIdentity,
        grants: carriedGrants
    };
    if (preservedGuestId) {
        sessionObj.guestId = preservedGuestId;
    }
    saveSession_(newToken, sessionObj);
    return { token: newToken, session: sessionObj };
}

/**
 * [v1.19.1] 로그인·로그아웃의 세션 바꾸기는 글 저장 차례 줄(스크립트 잠금)을 기다리지 않는다.
 * 세션은 캐시에만 있고 새 번호는 이 요청만 안다. 옛 번호는 deleteSession_이 '바뀐 세션' 표시를 남겨,
 * 동시에 돌던 권한 확인 요청이 옛 세션을 다시 저장해도 readSession_이 쓰지 않는다.
 */
function rotateSession_(oldToken, newIdentity, extraGrants, guestIdOverride, options) {
    return rotateSessionNoLock_(oldToken, newIdentity, extraGrants, guestIdOverride, options);
}

/**
 * 관리자 권한 검증: identity.kind === "admin" 그리고 admin grant 세대 일치.
 */
function requireAdmin_(sessionToken) {
    const sess = readSession_(sessionToken);
    if (!sess) {
        return {
            ok: false,
            error: {
                success: false,
                code: "SESSION_EXPIRED",
                message: "세션이 만료되었습니다. 다시 로그인해 주세요."
            }
        };
    }

    if (!sess.identity || sess.identity.kind !== "admin") {
        return {
            ok: false,
            error: {
                success: false,
                code: "TOKEN_EXPIRED",
                message: "관리자(교사) 권한이 유효하지 않습니다. 다시 로그인해 주세요."
            }
        };
    }

    const authState = getSettingsWithAuthState_();
    const savedAdminPw = normalizeSheetText_(authState.settings && authState.settings.Admin_Password);
    const adminGrant = sess.grants && sess.grants.admin;

    if (!savedAdminPw || !adminGrant || adminGrant.gen !== authState.adminGen) {
        if (sess.grants && sess.grants.admin) {
            delete sess.grants.admin;
            try { saveSession_(String(sessionToken).trim(), sess); } catch (e) {}
        }
        return {
            ok: false,
            error: {
                success: false,
                code: "TOKEN_EXPIRED",
                message: "관리자 비밀번호가 변경되었거나 권한이 만료되었습니다. 다시 로그인해 주세요."
            }
        };
    }

    return { ok: true, session: sess };
}

/**
 * 학생 신원 검증: Users 캐시(TTL 60초)의 현재 저장값 지문이 세션의 pwFp와 일치해야 합니다.
 * 불일치 시 세션을 삭제하고 TOKEN_EXPIRED를 반환합니다.
 */
function requireStudent_(sessionToken) {
    const sess = readSession_(sessionToken);
    if (!sess) {
        return {
            ok: false,
            error: {
                success: false,
                code: "SESSION_EXPIRED",
                message: "세션이 만료되었습니다. 다시 접속해 주세요."
            }
        };
    }

    if (!sess.identity || sess.identity.kind !== "student" || !sess.identity.userId) {
        return {
            ok: false,
            error: {
                success: false,
                code: "TOKEN_EXPIRED",
                message: "학생 로그인이 필요합니다."
            }
        };
    }

    const users = getUsersCached_();
    const user = users.find(u => u.userId === sess.identity.userId);
    if (!user) {
        deleteSession_(sessionToken);
        return {
            ok: false,
            error: {
                success: false,
                code: "TOKEN_EXPIRED",
                message: "학생 명단에 없어 로그인이 해제되었습니다. 선생님께 말씀해 주세요."
            }
        };
    }
    if (!sess.identity.pwFp || !user.pwFp || !constantTimeEquals_(user.pwFp, sess.identity.pwFp)) {
        deleteSession_(sessionToken);
        return {
            ok: false,
            error: {
                success: false,
                code: "TOKEN_EXPIRED",
                message: "비밀번호가 변경되어 로그인이 해제되었습니다. 다시 로그인해 주세요."
            }
        };
    }

    return { ok: true, session: sess, user: user };
}

/**
 * 관리자 전용 액션 중 비관리자(유효한 게스트/학생 세션)에게 FORBIDDEN을 반환해야 하는 경로용 검증 헬퍼.
 * 세션 만료(SESSION_EXPIRED) 및 비밀번호 변경으로 실효된 옛 관리자 세션(TOKEN_EXPIRED)은 기존 코드를 유지한다.
 */
function requireAdminOrForbidden_(sessionToken) {
    const auth = requireAdmin_(sessionToken);
    if (auth.ok) return auth;
    const sess = readSession_(sessionToken);
    if (sess && (!sess.identity || sess.identity.kind !== "admin")) {
        return {
            ok: false,
            error: {
                success: false,
                code: "FORBIDDEN",
                message: "관리자(교사) 권한이 필요합니다."
            }
        };
    }
    return auth;
}

/**
 * 검증된 writeAuth(resolveWriteSession_ 결과)에서 서버 신뢰 작성자 정보를 추출한다.
 * 요청의 authorId는 절대 사용하지 않는다.
 */
function resolveAuthorFromSession_(writeAuth) {
    if (!writeAuth || !writeAuth.session || !writeAuth.session.identity) {
        return { kind: "guest", authorId: "", userName: "" };
    }
    if (writeAuth.isAdmin) {
        return { kind: "admin", authorId: "teacher_admin", userName: "" };
    }
    if (writeAuth.student) {
        return {
            kind: "student",
            authorId: String(writeAuth.student.userId || "").trim(),
            userName: String(writeAuth.student.userName || writeAuth.session.identity.userName || "").trim()
        };
    }
    const guestId = normalizeAuthorIdForCompare_(
        writeAuth.session.guestId || writeAuth.session.identity.userId
    );
    return { kind: "guest", authorId: guestId, userName: "" };
}

/**
 * 쓰기 정책 판정용 Settings 조회 헬퍼.
 * insideLock=true일 때는 syncSecretGeneration_(잠금 사용)을 호출하지 않고
 * 에포크 검증 캐시 히트 또는 Settings 시트 직접 읽기로 중첩 잠금을 원천 차단한다.
 */
function getSettingsForPolicy_(insideLock) {
    if (!insideLock) {
        const authState = getSettingsWithAuthState_();
        return (authState && authState.settings) || {};
    }
    const cache = CacheService.getScriptCache();
    const currentEpoch = cache.get(SETTINGS_EPOCH_KEY);
    if (currentEpoch) {
        const cachedRaw = cache.get(SETTINGS_CACHE_KEY);
        if (cachedRaw) {
            try {
                const parsed = JSON.parse(cachedRaw);
                if (parsed && parsed.epoch === currentEpoch && parsed.settings && typeof parsed.settings === "object") {
                    return parsed.settings;
                }
            } catch (e) {}
        }
    }
    return getAppSettings_() || {};
}

/**
 * 쓰기 정책 검사 (M2a 보드 게이트 통과 뒤 적용).
 * 검사 순서: 관리자 통과 -> 전역 동결(FROZEN) -> 보드 동결(FROZEN) -> 가입 허용 모드 게스트(FORBIDDEN)
 *           -> 학생 Viewer(FORBIDDEN) -> 보드별 댓글/반응 정책(FORBIDDEN).
 * 설정·보드 메타·권한 모두 TTL 60초 + 에포크 검증 캐시를 사용한다.
 * 잠금 안에서 호출할 때는 options.insideLock=true를 전달해 중첩 잠금 없이 최신 정책을 재검증한다.
 */
function checkWritePolicy_(session, boardId, kind, boardMetaOpt, options) {
    if (session && session.identity && session.identity.kind === "admin") {
        return { ok: true };
    }
    const insideLock = Boolean(options && options.insideLock);
    const settings = getSettingsForPolicy_(insideLock);

    if (String(settings.Is_Global_Frozen || "").trim().toUpperCase() === "TRUE") {
        return {
            ok: false,
            reason: "frozen",
            error: {
                success: false,
                code: "FROZEN",
                message: "지금은 모든 프로젝트가 마감되어 글을 쓸 수 없어요. 선생님께 문의하세요."
            }
        };
    }

    const boardMeta = boardMetaOpt || (boardId ? findBoardMeta_(boardId) : null);
    const boardPolicy = extractBoardPolicy_(boardMeta);
    if (boardPolicy.isFrozen) {
        return {
            ok: false,
            reason: "frozen",
            error: {
                success: false,
                code: "FROZEN",
                message: "이 프로젝트는 활동이 마감되어 글을 쓸 수 없어요."
            }
        };
    }

    const identityKind = (session && session.identity && session.identity.kind) || "guest";
    const isSignupMode = String(settings.Allow_Student_Signup || "").trim().toUpperCase() === "TRUE";
    if (isSignupMode && identityKind !== "student") {
        return {
            ok: false,
            reason: "login_required",
            error: {
                success: false,
                code: "FORBIDDEN",
                message: "학생 회원 로그인이 필요한 프로젝트 공간입니다."
            }
        };
    }

    if (identityKind === "student") {
        const userId = String((session && session.identity && session.identity.userId) || "").trim();
        const permLevel = getEffectiveStudentPermission_(boardId, userId, settings, boardMeta);
        if (permLevel === "Viewer") {
            return {
                ok: false,
                reason: "viewer",
                error: {
                    success: false,
                    code: "FORBIDDEN",
                    message: "이 프로젝트에 대한 쓰기 권한이 없습니다. (읽기 전용)"
                }
            };
        }
    } else if (identityKind === "guest" && boardPolicy.requireJoinKey) {
        const joinKey = normalizeSheetText_(boardMeta && boardMeta.Join_Key);
        if (!isValidJoinKey_(joinKey)) {
            return {
                ok: false,
                reason: "join_key_missing",
                error: {
                    success: false,
                    code: "FORBIDDEN",
                    reason: "join_key_missing",
                    message: "선생님이 참여 링크를 준비 중이에요."
                }
            };
        }
        if (!hasValidJoinGrant_(session, boardId, joinKey, { insideLock: insideLock })) {
            return {
                ok: false,
                reason: "view_link",
                error: {
                    success: false,
                    code: "FORBIDDEN",
                    reason: "view_link",
                    message: "보기 링크로 열렸어요. 선생님께 참여 링크(QR)를 받아 들어오면 글을 올릴 수 있어요."
                }
            };
        }
    }

    if (kind === "addComment" && !boardPolicy.allowComments) {
        return {
            ok: false,
            reason: "comments_disabled",
            error: {
                success: false,
                code: "FORBIDDEN",
                message: "이 프로젝트는 댓글이 꺼져 있습니다."
            }
        };
    }

    if (kind === "react" && !boardPolicy.allowReactions) {
        return {
            ok: false,
            reason: "reactions_disabled",
            error: {
                success: false,
                code: "FORBIDDEN",
                message: "이 프로젝트는 좋아요 기능이 꺼져 있습니다."
            }
        };
    }

    return { ok: true };
}

/**
 * 글/댓글 쓰기 액션용 세션 검증 헬퍼.
 * admin 세션이면 requireAdmin, student 세션이면 requireStudent를 검증합니다.
 */
function resolveWriteSession_(sessionToken) {
    const sess = readSession_(sessionToken);
    if (!sess) {
        return {
            ok: false,
            error: {
                success: false,
                code: "SESSION_EXPIRED",
                message: "세션이 만료되었습니다. 다시 접속해 주세요."
            }
        };
    }
    const kind = sess.identity && sess.identity.kind;
    if (kind === "admin") {
        const adminAuth = requireAdmin_(sessionToken);
        if (!adminAuth.ok) return adminAuth;
        return { ok: true, session: sess, isAdmin: true };
    }
    if (kind === "student") {
        const stuAuth = requireStudent_(sessionToken);
        if (!stuAuth.ok) return stuAuth;
        return { ok: true, session: sess, isAdmin: false, student: stuAuth.user };
    }
    return { ok: true, session: sess, isAdmin: false };
}

/**
 * 신규 세션 발급 (게스트). 서명 게스트 토큰 검증 또는 옛 guest_ 토큰 1회 승격.
 */
function handleStartSession_(data) {
    const resolved = resolveGuestToken_(data && data.guestToken);
    const identity = { kind: "guest", userId: resolved.guestId };
    const newToken = Utilities.getUuid();
    saveSession_(newToken, {
        identity: identity,
        grants: {},
        guestId: resolved.guestId
    });
    perfLap_("session");
    const out = {
        success: true,
        session: newToken,
        guestToken: resolved.guestToken,
        identity: identity
    };
    // [성능] 첫 화면: 직접 링크(?boardId=)로 들어오면 로비 대신 그 프로젝트 응답을 한 번의 왕복으로 담는다.
    // 잠겼거나 없으면(locked / NOT_FOUND) 아래 withLobby 경로로 폴백해 기존처럼 로비·암호 화면을 보여 준다.
    let prefetchedBoardOk = false;
    if (data && typeof data.withBoardId === "string" && data.withBoardId.trim()) {
        try {
            const targetBoardId = data.withBoardId.trim();
            if (typeof data.joinKey === "string" && data.joinKey.trim()) {
                const verifyRes = handleVerifyJoinKey_({
                    session: newToken,
                    boardId: targetBoardId,
                    joinKey: data.joinKey.trim()
                }, { freshSessionToken: newToken });
                const parsedVerify = (verifyRes && typeof verifyRes.getContent === "function")
                    ? JSON.parse(verifyRes.getContent())
                    : verifyRes;
                if (parsedVerify) {
                    out.joinStatus = parsedVerify;
                }
            }
            const boardResponse = handleGetBoardData_({ session: newToken, boardId: targetBoardId });
            const parsedBoard = (boardResponse && typeof boardResponse.getContent === "function")
                ? JSON.parse(boardResponse.getContent())
                : boardResponse;
            if (parsedBoard && parsedBoard.success === true && !parsedBoard.locked) {
                out.board = parsedBoard;
                prefetchedBoardOk = true;
            }
        } catch (boardErr) {
            console.error("첫 화면 프로젝트 동시 불러오기 실패: ", boardErr);
        }
    }
    // [성능] 첫 화면: 세션 시작과 로비 불러오기를 한 번의 왕복으로 처리한다.
    // 방금 만든 손님 세션으로 일반 getLobbyData와 똑같이 처리하므로 권한 판단은 그대로다.
    if (!prefetchedBoardOk && data && data.withLobby === true) {
        try {
            const lobbyResponse = handleGetLobbyData_({ session: newToken });
            out.lobby = (lobbyResponse && typeof lobbyResponse.getContent === "function")
                ? JSON.parse(lobbyResponse.getContent())
                : lobbyResponse;
        } catch (lobbyErr) {
            // 로비를 못 불러와도 세션 시작은 성공으로 두고, 화면이 따로 다시 요청한다.
            console.error("첫 화면 로비 동시 불러오기 실패: ", lobbyErr);
        }
    }
    return JSONResponse_(out);
}

/**
 * 로그아웃: 현재 세션을 삭제하고 기존 guestId 기준의 새 게스트 세션을 발급합니다.
 */
function handleLogout_(data) {
    const oldToken = data && data.session;
    const oldSession = oldToken ? readSession_(oldToken) : null;
    let guestId;
    let guestToken = null;

    if (data && data.guestToken) {
        const resolved = resolveGuestToken_(data.guestToken);
        guestId = resolved.guestId;
        guestToken = resolved.guestToken;
    } else if (oldSession && oldSession.guestId) {
        guestId = oldSession.guestId;
        guestToken = signGuestId_(guestId);
    } else {
        const resolved = resolveGuestToken_(null);
        guestId = resolved.guestId;
        guestToken = resolved.guestToken;
    }

    const identity = { kind: "guest", userId: guestId };
    // 로그아웃 시 view/boards/admin/join grant를 모두 버린다.
    const rotated = rotateSession_(oldToken, identity, null, guestId, { clearGrants: true });
    return JSONResponse_({
        success: true,
        session: rotated.token,
        guestToken: guestToken,
        identity: identity
    });
}

/**
 * [2026-11-27] M2a 보기·보드 암호 grant 세대 번호 검증 유틸.
 * grants.view = { gen }, grants.boards = { "<boardId>": gen }.
 */
function hasValidViewGrant_(session) {
    const authState = getSettingsWithAuthState_();
    const savedPw = normalizeSheetText_(authState.settings && authState.settings.View_Password);
    if (savedPw === "") return true;
    if (!session || !session.grants || !session.grants.view) return false;
    return typeof session.grants.view.gen === "number" && session.grants.view.gen === authState.viewGen;
}

function hasValidBoardGrant_(session, boardId, currentBoardPassword) {
    const id = String(boardId || "").trim();
    const savedPw = normalizeSheetText_(currentBoardPassword);
    if (savedPw === "") return true;
    if (!session || !session.grants || !session.grants.boards) return false;
    const grantedGen = session.grants.boards[id];
    if (typeof grantedGen !== "number") return false;
    const currentGen = getBoardPasswordGen_(id, savedPw);
    return grantedGen === currentGen;
}

/**
 * Author_ID 비교용 정규화: 서명 게스트 토큰(guest_xxx.<sig>)이면 '.' 앞부분 반환.
 */
function normalizeAuthorIdForCompare_(rawAuthorId) {
    const str = normalizeSheetText_(rawAuthorId);
    if (!str) return "";
    if (str.startsWith("guest_")) {
        const dotIdx = str.indexOf(".");
        if (dotIdx !== -1) {
            return str.substring(0, dotIdx);
        }
    }
    return str;
}

function buildPublicIdentity_(identity) {
    if (!identity) return null;
    const out = { kind: identity.kind, userId: identity.userId };
    if (identity.userName) out.userName = identity.userName;
    return out;
}

/**
 * Boards 행에서 Board_Password를 제거하고 hasPassword(boolean)를 추가한다.
 */
/**
 * Boards 행에서 허용 목록 필드만 추려 반환한다(Join_Key, Board_Password 등 비밀값 원천 차단).
 */
const BOARD_PUBLIC_ALLOWLIST_ = [
    "Board_ID", "Board_Name", "Created_At", "Last_Accessed", "Is_Visible",
    "Status", "Deleted_At", "Deleted_By", "Delete_Op_ID", "Deleted_Root",
    "Is_Frozen", "Allow_Comments", "Allow_Reactions", "Require_Approval",
    "Board_Theme", "Join_Key_Required"
];

function isBoardLinkOnly_(boardRow) {
    return normalizeSheetText_(boardRow && boardRow.Link_Only).toUpperCase() === "TRUE";
}

function maskBoard_(boardRow) {
    const src = boardRow || {};
    const masked = {};
    for (let i = 0; i < BOARD_PUBLIC_ALLOWLIST_.length; i++) {
        const k = BOARD_PUBLIC_ALLOWLIST_[i];
        if (src[k] !== undefined) {
            masked[k] = src[k];
        }
    }
    masked.hasPassword = normalizeSheetText_(src.Board_Password) !== "";
    masked.theme = normalizeBoardTheme_(src.Board_Theme);
    masked.defaultView = normalizeBoardDefaultView_(src.Default_View);
    masked.defaultSort = normalizeBoardDefaultSort_(src.Default_Sort);
    masked.cardComments = normalizeBoardDefaultCardComments_(src.Default_Card_Comments);
    masked.masonryLayout = normalizeBoardMasonryLayout_(src.Masonry_Layout);
    masked.requireJoinKey = normalizeSheetText_(src.Join_Key_Required).toUpperCase() === "TRUE";
    masked.linkOnly = isBoardLinkOnly_(src);
    return masked;
}

/**
 * Posts/Comments 행에서 Author_ID를 제거하고 isMine(boolean)을 추가한다.
 */
/**
 * [UX·신뢰] 손님(로그인하지 않은 사용자)이 선생님인 척하지 못하도록 막는 이름.
 * 공백·대소문자를 무시하고 비교한다. 교사 모드와 학생 계정(서버가 정한 이름)은 해당 없음.
 */
const RESERVED_GUEST_NAMES_ = ["선생님", "교사", "담임", "담임선생님", "관리자", "teacher", "admin"];

function isReservedGuestName_(name) {
    const key = normalizeSheetText_(name).replace(/\s+/g, "").toLowerCase();
    if (!key) return false;
    return RESERVED_GUEST_NAMES_.some(function (reserved) {
        return key === reserved.toLowerCase();
    });
}

function reservedGuestNameError_() {
    return { success: false, code: "INVALID_INPUT", message: "'선생님' 같은 이름은 선생님만 쓸 수 있어요. 다른 이름을 적어 주세요." };
}

function maskOwnedItem_(item, viewerUserId, includeAuthorKey) {
    const masked = {};
    for (const k in item) {
        if (k === "Author_ID") continue;
        masked[k] = item[k];
    }
    const itemAuthorId = normalizeAuthorIdForCompare_(item.Author_ID);
    masked.isMine = Boolean(viewerUserId && itemAuthorId && itemAuthorId === viewerUserId);
    // 선생님(교사 모드)이 쓴 글·댓글인지만 알려 준다(작성자 ID 자체는 보내지 않는다). 화면에서 선생님 댓글을 구분해 보여 줄 때 쓴다.
    masked.byTeacher = itemAuthorId === normalizeAuthorIdForCompare_("teacher_admin");
    // [v1.15.0] 교사에게만 글쓴이 구분값을 보낸다(학생별 보기에서 학생 계정과 글을 잇는 데 씀). 학생·손님 응답에는 넣지 않는다.
    if (includeAuthorKey) masked.authorKey = itemAuthorId;
    return masked;
}

/**
 * 보드 원본 캐시 객체에서 브라우저 응답용 마스킹 객체를 생성한다.
 * 숨김 주제·승인 대기 판정은 6시간 원본 캐시가 아닌 TTL 60초 메타 캐시 기준으로 매 요청 수행한다.
 */
function buildBoardResponse_(raw, session) {
    const isAdmin = Boolean(session && session.identity && session.identity.kind === "admin");
    const viewerUserId = (session && session.identity && session.identity.userId)
        ? normalizeAuthorIdForCompare_(
            session.identity.kind === "guest"
                ? (session.guestId || session.identity.userId)
                : session.identity.userId
        )
        : "";
    const boardId = String((raw.board && raw.board.Board_ID) || "").trim();
    const policy = extractBoardPolicy_(raw.board);
    const maskedBoard = maskBoard_(raw.board);
    maskedBoard.policy = policy;
    const writePolicyCheck = checkWritePolicy_(session, boardId, "addPost", raw.board);
    maskedBoard.canWrite = Boolean(writePolicyCheck.ok);
    maskedBoard.writeBlockReason = writePolicyCheck.ok ? "" : String(writePolicyCheck.reason || "");
    maskedBoard.canComment = Boolean(checkWritePolicy_(session, boardId, "addComment", raw.board).ok);
    maskedBoard.canReact = Boolean(checkWritePolicy_(session, boardId, "react", raw.board).ok);

    // 숨긴 주제·승인 대기 상태는 TTL 60초 + 에포크 메타 캐시에서 읽어 6시간 원본 캐시 지연을 차단한다.
    const hiddenTopicSet = getHiddenTopicSetForBoard_(boardId);
    const pendingPostSet = readPendingPostIdSet_();
    const reactionsByPost = (raw && raw.reactionsByPost) || {};

    const rawTopics = raw.topics || [];
    const maskedTopics = [];
    for (let i = 0; i < rawTopics.length; i++) {
        const t = rawTopics[i];
        const tName = normalizeSheetText_(t.Topic_Name);
        const isHidden = Boolean(hiddenTopicSet[tName]);
        if (!isAdmin && isHidden) continue;
        const copy = {};
        for (const k in t) copy[k] = t[k];
        if (isAdmin) {
            copy.isHidden = isHidden;
            copy.Is_Hidden = isHidden ? "TRUE" : "FALSE";
        }
        maskedTopics.push(copy);
    }

    const rawPosts = raw.posts || [];
    const visiblePosts = [];
    const visiblePostIdSet = {};
    let pendingCount = 0;

    for (let i = 0; i < rawPosts.length; i++) {
        const p = rawPosts[i];
        const pid = String(p.Post_ID || "").trim();
        const topicName = normalizeSheetText_(p.Topic);
        const isTopicHidden = Boolean(hiddenTopicSet[topicName]);
        const isPending = Boolean(pid && pendingPostSet[pid]);
        if (isPending) pendingCount++;

        const masked = maskOwnedItem_(p, viewerUserId, isAdmin);
        if (!isAdmin) {
            if (isTopicHidden) continue;
            if (isPending && !masked.isMine) continue;
        }

        const likers = (pid && Array.isArray(reactionsByPost[pid])) ? reactionsByPost[pid] : [];
        masked.likeCount = likers.length;
        masked.likedByMe = Boolean(viewerUserId && likers.indexOf(viewerUserId) !== -1);
        masked.isPinned = normalizeSheetText_(p.Is_Pinned).toUpperCase() === "TRUE";
        masked.pinnedAt = masked.isPinned ? normalizeSheetText_(p.Pinned_At) : "";
        const rawColor = normalizeSheetText_(p.Card_Color).toLowerCase();
        masked.cardColor = Object.prototype.hasOwnProperty.call(ALLOWED_CARD_COLORS, rawColor) ? rawColor : "";
        masked.approval = isPending ? "Pending" : "Approved";
        masked.Approval = masked.approval;
        masked.link = buildPostLinkObjectFromRow_(p);
        delete masked.Replaced_File_IDs;

        visiblePosts.push(masked);
        if (pid) visiblePostIdSet[pid] = true;
    }

    if (isAdmin) {
        maskedBoard.pendingCount = pendingCount;
    }

    const rawComments = raw.comments || [];
    const visibleComments = [];
    for (let i = 0; i < rawComments.length; i++) {
        const c = rawComments[i];
        const cPostId = String(c.Post_ID || "").trim();
        if (!cPostId || !visiblePostIdSet[cPostId]) continue;
        const maskedComment = maskOwnedItem_(c, viewerUserId, isAdmin);
        const cid = String(c.Comment_ID || "").trim();
        const commentLikers = (cid && Array.isArray(reactionsByPost[cid])) ? reactionsByPost[cid] : [];
        maskedComment.likeCount = commentLikers.length;
        maskedComment.likedByMe = Boolean(viewerUserId && commentLikers.indexOf(viewerUserId) !== -1);
        visibleComments.push(maskedComment);
    }

    return {
        success: true,
        board: maskedBoard,
        topics: maskedTopics,
        posts: visiblePosts,
        comments: visibleComments
    };
}

/**
 * 현재 캐시 세대 표식을 반환한다(없으면 신규 발급).
 */
function getCacheGen_() {
    const cache = CacheService.getScriptCache();
    let gen = cache.get(CACHE_GEN_KEY);
    if (!gen) {
        gen = Utilities.getUuid();
        try { cache.put(CACHE_GEN_KEY, gen, SESSION_TTL_SEC); } catch (e) {}
    }
    return gen;
}

function getBoardDataGen_(boardId) {
    const id = String(boardId || "").trim();
    if (!id) return getCacheGen_();
    const cache = CacheService.getScriptCache();
    const key = BOARD_DATA_GEN_PREFIX + id;
    let gen = cache.get(key);
    if (!gen) {
        gen = Utilities.getUuid();
        try { cache.put(key, gen, SESSION_TTL_SEC); } catch (e) {}
    }
    return gen;
}

function bumpBoardDataGen_(boardId) {
    const id = String(boardId || "").trim();
    if (!id) return;
    const cache = CacheService.getScriptCache();
    try {
        cache.put(BOARD_DATA_GEN_PREFIX + id, Utilities.getUuid(), SESSION_TTL_SEC);
    } catch (e) {
        console.error("프로젝트 캐시 세대 갱신 실패, 전역 세대로 대체 (" + id + "): ", e);
        try {
            cache.put(CACHE_GEN_KEY, Utilities.getUuid(), SESSION_TTL_SEC);
        } catch (globalErr) {
            console.error("전역 캐시 세대 대체 갱신도 실패, 해당 프로젝트 캐시 키 삭제 시도 (" + id + "): ", globalErr);
            try {
                const g = cache.get(CACHE_GEN_KEY);
                const bg = cache.get(BOARD_DATA_GEN_PREFIX + id);
                if (g && bg) {
                    const baseKey = "BOARD_" + g + "_" + bg + "_" + id;
                    const keysToRemove = [baseKey];
                    for (let i = 0; i < BOARD_CACHE_MAX_CHUNKS; i++) {
                        keysToRemove.push(baseKey + "_c" + i);
                    }
                    if (typeof cache.removeAll === "function") {
                        cache.removeAll(keysToRemove);
                    } else {
                        keysToRemove.forEach(function (k) { cache.remove(k); });
                    }
                }
            } catch (rmErr) {
                console.error("프로젝트 캐시 키 삭제도 실패 (" + id + "): ", rmErr);
            }
        }
    }
}

/**
 * 직렬화 결과의 UTF-8 바이트 크기가 90KB 이하일 때만 캐시에 저장한다.
 */
function putCacheIfUnderLimit_(cache, key, jsonString, ttlSec) {
    const byteLen = stringToUtf8Bytes_(jsonString).length;
    if (byteLen > MAX_CACHE_BYTES) {
        console.warn("캐시 크기 초과로 저장 생략 (" + key + "): " + byteLen + " bytes");
        return false;
    }
    try {
        cache.put(key, jsonString, ttlSec);
        return true;
    } catch (err) {
        console.warn("캐시 저장 실패 (" + key + "): ", err);
        return false;
    }
}

/**
 * 90KB를 넘는 보드 콘텐츠를 청크로 나눠 저장한다(최대 BOARD_CACHE_MAX_CHUNKS개).
 */
function writeBoardCacheChunked_(cache, baseKey, jsonString, ttlSec) {
    const byteLen = stringToUtf8Bytes_(jsonString).length;
    if (byteLen <= MAX_CACHE_BYTES) {
        try {
            cache.put(baseKey, jsonString, ttlSec);
            return true;
        } catch (err) {
            console.warn("보드 캐시 저장 실패 (" + baseKey + "): ", err);
            return false;
        }
    }
    const chunks = [];
    for (let i = 0; i < jsonString.length; i += BOARD_CACHE_CHUNK_CHARS) {
        chunks.push(jsonString.substring(i, i + BOARD_CACHE_CHUNK_CHARS));
    }
    if (chunks.length > BOARD_CACHE_MAX_CHUNKS) {
        console.warn("보드 캐시 청크 한도 초과로 저장 생략 (" + baseKey + "): " + chunks.length + " chunks");
        return false;
    }
    const map = {};
    for (let i = 0; i < chunks.length; i++) {
        map[baseKey + "_c" + i] = chunks[i];
    }
    map[baseKey] = BOARD_CACHE_CHUNK_MANIFEST_PREFIX + chunks.length;
    try {
        if (typeof cache.putAll === "function") {
            cache.putAll(map, ttlSec);
        } else {
            Object.keys(map).forEach(function (k) { cache.put(k, map[k], ttlSec); });
        }
        return true;
    } catch (err) {
        console.warn("보드 캐시 청크 저장 실패 (" + baseKey + "): ", err);
        return false;
    }
}

/**
 * 단일 또는 청크 보드 캐시를 읽는다. 청크가 하나라도 없으면 null을 반환해 전체를 다시 읽게 한다.
 */
function readBoardCacheChunked_(cache, baseKey) {
    const raw = cache.get(baseKey);
    if (!raw) return null;
    if (raw.indexOf(BOARD_CACHE_CHUNK_MANIFEST_PREFIX) !== 0) {
        return raw;
    }
    const count = Number(raw.substring(BOARD_CACHE_CHUNK_MANIFEST_PREFIX.length));
    if (!Number.isInteger(count) || count < 1 || count > BOARD_CACHE_MAX_CHUNKS) {
        return null;
    }
    const keys = [];
    for (let i = 0; i < count; i++) {
        keys.push(baseKey + "_c" + i);
    }
    const found = typeof cache.getAll === "function"
        ? cache.getAll(keys)
        : (function () {
            const out = {};
            for (let i = 0; i < keys.length; i++) {
                const v = cache.get(keys[i]);
                if (v !== null && v !== undefined) out[keys[i]] = v;
            }
            return out;
        })();
    let joined = "";
    for (let i = 0; i < keys.length; i++) {
        const part = found && found[keys[i]];
        if (typeof part !== "string" || part.length === 0) {
            return null;
        }
        joined += part;
    }
    return joined;
}

/**
 * 단일 보드 콘텐츠 원본(마스킹 전) 캐시 조회: BOARD_<gen>_<boardId> (TTL 6시간).
 * 게이트 판단에는 사용하지 않으며, 반드시 메타 게이트(findBoardMeta_) 통과 후에만 읽는다.
 */
/**
 * [성능] 시트 4개(주제·글·댓글·반응)를 한 번 읽은 김에 모든 보드의 원본 콘텐츠를 보드별로 나눈다.
 * 보드 하나를 처음 열 때 다른 보드의 캐시도 함께 채워, 다른 보드의 첫 열기가 시트를 다시 읽지 않게 한다.
 * 보드별 규칙은 예전 단일 보드 계산과 같다:
 * - 주제·글: 활성 행 중 Board_ID 일치(시트 순서 유지)
 * - 댓글: 활성 행 중 Post_ID가 있으면 그 보드의 활성 글일 때만, 없으면 Board_ID 일치
 * - 반응: 그 보드의 활성 글에 달린 것만, 사용자 ID(정규화) 중복 제거
 */
function splitBoardContentBySheets_(allTopics, allPosts, allComments, allReactions, boardIds) {
    const out = {};
    const ensure = function (bid) {
        if (!out[bid]) out[bid] = { topics: [], posts: [], comments: [], reactionsByPost: {} };
        return out[bid];
    };
    for (let i = 0; i < boardIds.length; i++) {
        if (boardIds[i]) ensure(boardIds[i]);
    }

    for (let i = 0; i < allTopics.length; i++) {
        const t = allTopics[i];
        if (!isRowActive_(t.Status)) continue;
        const bid = String(t.Board_ID || "").trim();
        if (!bid) continue;
        ensure(bid).topics.push(t);
    }

    const postBoard = {};
    for (let i = 0; i < allPosts.length; i++) {
        const p = allPosts[i];
        if (!isRowActive_(p.Status)) continue;
        const bid = String(p.Board_ID || "").trim();
        if (!bid) continue;
        ensure(bid).posts.push(p);
        const pid = String(p.Post_ID || "").trim();
        if (pid) {
            if (!postBoard[pid]) postBoard[pid] = {};
            postBoard[pid][bid] = true;
        }
    }

    // [v1.11.0] 댓글 하트도 reactionsByPost에 댓글 ID로 담는다(댓글 ID는 c_로 시작해 글 ID와 겹치지 않음).
    const commentBoard = {};
    const markCommentBoard = function (c, bid) {
        const cid = String(c.Comment_ID || "").trim();
        if (!cid) return;
        if (!commentBoard[cid]) commentBoard[cid] = {};
        commentBoard[cid][bid] = true;
    };
    for (let i = 0; i < allComments.length; i++) {
        const c = allComments[i];
        if (!isRowActive_(c.Status)) continue;
        const cPostId = String(c.Post_ID || "").trim();
        if (cPostId) {
            const owners = postBoard[cPostId];
            if (!owners) continue;
            Object.keys(owners).forEach(function (bid) { ensure(bid).comments.push(c); markCommentBoard(c, bid); });
            continue;
        }
        const cBoardId = String(c.Board_ID || "").trim();
        if (cBoardId) { ensure(cBoardId).comments.push(c); markCommentBoard(c, cBoardId); }
    }

    // 원본 캐시에는 글별 좋아요 누른 사용자 ID 목록만 보관하고, 응답 단계(buildBoardResponse_)에서 likeCount/likedByMe로 축약한다.
    for (let i = 0; i < allReactions.length; i++) {
        const r = allReactions[i];
        const pid = String(r.Post_ID || "").trim();
        const owners = pid ? (postBoard[pid] || commentBoard[pid]) : null;
        if (!owners) continue;
        const uid = normalizeAuthorIdForCompare_(r.User_ID);
        if (!uid) continue;
        Object.keys(owners).forEach(function (bid) {
            const byPost = ensure(bid).reactionsByPost;
            if (!byPost[pid]) byPost[pid] = [];
            if (byPost[pid].indexOf(uid) === -1) byPost[pid].push(uid);
        });
    }
    return out;
}

function readBoardContentRaw_(boardId) {
    const targetId = String(boardId || "").trim();
    if (!targetId) return null;

    const cache = CacheService.getScriptCache();
    const genBefore = getCacheGen_();
    const boardGenBefore = getBoardDataGen_(targetId);
    const cacheKey = "BOARD_" + genBefore + "_" + boardGenBefore + "_" + targetId;
    const cached = readBoardCacheChunked_(cache, cacheKey);
    if (cached) {
        try {
            const parsedCached = JSON.parse(cached);
            perfNote_("contentCacheHit", 1);
            perfNote_("contentKB", cached.length / 1024);
            return parsedCached;
        } catch (e) {}
    }
    perfNote_("contentCacheHit", 0);
    perfLap_("contentCacheCheck");

    let boardIds = [targetId];
    try {
        readBoardsMeta_().forEach(function (b) {
            const bid = String(b.Board_ID || "").trim();
            if (bid && boardIds.indexOf(bid) === -1) boardIds.push(bid);
        });
    } catch (e) {}

    // [v1.6.1] 시트 4개를 읽기 전에 전역 세대와 모든 프로젝트 세대를 한 번에(getAll) 캡처한다.
    // 읽은 뒤 다시 한 번에 읽어, 세대가 그대로인 프로젝트만 안전하게 캐시·예열한다.
    const allGenKeys = [CACHE_GEN_KEY].concat(boardIds.map(function (bid) { return BOARD_DATA_GEN_PREFIX + bid; }));
    const readGenSnapshot = function () {
        if (typeof cache.getAll === "function") {
            return cache.getAll(allGenKeys) || {};
        }
        const out = {};
        for (let i = 0; i < allGenKeys.length; i++) {
            const v = cache.get(allGenKeys[i]);
            if (v !== null && v !== undefined) out[allGenKeys[i]] = v;
        }
        return out;
    };
    const beforeGenMap = readGenSnapshot();
    const genMapInit = {};
    boardIds.forEach(function (bid) {
        const gk = BOARD_DATA_GEN_PREFIX + bid;
        if (!beforeGenMap[gk]) {
            const fresh = Utilities.getUuid();
            beforeGenMap[gk] = fresh;
            genMapInit[gk] = fresh;
        }
    });
    if (Object.keys(genMapInit).length > 0) {
        try {
            if (typeof cache.putAll === "function") {
                cache.putAll(genMapInit, SESSION_TTL_SEC);
            } else {
                Object.keys(genMapInit).forEach(function (k) { cache.put(k, genMapInit[k], SESSION_TTL_SEC); });
            }
        } catch (e) {}
    }
    const targetBoardGenBefore = beforeGenMap[BOARD_DATA_GEN_PREFIX + targetId] || boardGenBefore;

    const allTopics = getSheetDataAsObjects_(getSheet_("Topics"));
    perfLap_("readTopics");
    // [v1.20.0] 이 프로젝트와 예열할 다른 프로젝트들(boardIds)의 줄. 지금은 공용 탭을 한 번 읽는다.
    const allPosts = readContentRows_("Posts", boardIds);
    perfLap_("readPosts");
    const allComments = readContentRows_("Comments", boardIds);
    perfLap_("readComments");
    const allReactions = effectiveReactionRows_(readContentRows_("Reactions", boardIds));
    perfLap_("readReactions");

    const byBoard = splitBoardContentBySheets_(allTopics, allPosts, allComments, allReactions, boardIds);
    const raw = byBoard[targetId] || { topics: [], posts: [], comments: [], reactionsByPost: {} };
    perfLap_("contentFilter");

    const afterGenMap = readGenSnapshot();
    const jsonString = JSON.stringify(raw);
    perfNote_("contentKB", jsonString.length / 1024);
    if (afterGenMap[CACHE_GEN_KEY] === genBefore) {
        if (afterGenMap[BOARD_DATA_GEN_PREFIX + targetId] === targetBoardGenBefore) {
            const targetSaveKey = "BOARD_" + genBefore + "_" + targetBoardGenBefore + "_" + targetId;
            const stored = writeBoardCacheChunked_(cache, targetSaveKey, jsonString, SESSION_TTL_SEC);
            perfNote_("contentStored", stored ? 1 : 0);
        } else {
            perfNote_("contentStored", 0);
        }
        // 시트를 읽는 동안 전역 세대와 해당 프로젝트 세대가 모두 그대로인 프로젝트만 예열한다(90KB 이하).
        try {
            const others = {};
            let otherCount = 0;
            Object.keys(byBoard).forEach(function (bid) {
                if (bid === targetId) return;
                const gk = BOARD_DATA_GEN_PREFIX + bid;
                const bgBefore = beforeGenMap[gk];
                const bgAfter = afterGenMap[gk];
                if (!bgBefore || bgBefore !== bgAfter) return;
                const otherJson = JSON.stringify(byBoard[bid]);
                if (stringToUtf8Bytes_(otherJson).length > MAX_CACHE_BYTES) return;
                others["BOARD_" + genBefore + "_" + bgBefore + "_" + bid] = otherJson;
                otherCount++;
            });
            if (otherCount > 0) {
                cache.putAll(others, SESSION_TTL_SEC);
            }
            perfNote_("contentWarmed", otherCount);
        } catch (warmErr) {
            console.warn("다른 보드 캐시 채우기 실패: ", warmErr);
        }
    } else {
        perfNote_("contentStored", 0);
        perfNote_("contentWarmed", 0);
    }
    perfLap_("contentCachePut");
    return raw;
}

/**
 * 시트의 Posts 행에서 활성(Active) Post_ID의 핵심 메타(소속 보드·주제·작성자·승인 상태)를 직접 읽는다.
 */
/**
 * [v1.10.2] 잠금 안에서 쓰는 빠른 글 찾기: Posts 전체를 읽지 않고 Post_ID 열에서 TextFinder로 행을 찾아 그 행만 읽는다.
 * 결과는 findActivePostMetaById_와 같다(활성 행만). TextFinder를 못 쓰면 원래 방식으로 읽는다.
 */
/**
 * [v1.20.0 0단계] 글·댓글 찾기는 프로젝트 번호를 함께 받을 수 있다. 받으면 그 프로젝트 탭에서만 찾고,
 * 찾은 글이 다른 프로젝트 것이면 없는 것으로 본다(다른 프로젝트 글을 건드리는 길을 막음).
 */
function matchContentBoard_(meta, boardId) {
    const bid = String(boardId || "").trim();
    if (!meta || !bid) return meta || null;
    return String(meta.Board_ID || "").trim() === bid ? meta : null;
}

function findActivePostMetaByIdFast_(postId, boardId) {
    return matchContentBoard_(findActivePostMetaByIdFastIn_(postId, boardId), boardId);
}

function findActivePostMetaByIdFastIn_(postId, boardId) {
    const targetId = String(postId || "").trim();
    if (!targetId) return null;
    const sheet = contentSheet_("Posts", String(boardId || "").trim() || CONTENT_ALL_BOARDS_);
    if (!sheet) return null;
    if (typeof sheet.getLastRow !== "function" || typeof sheet.getLastColumn !== "function") return findActivePostMetaById_(targetId, boardId);
    const lastRow = sheet.getLastRow();
    const lastCol = sheet.getLastColumn();
    if (lastRow <= 1 || lastCol <= 0) return null;
    const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    const idIdx = headers.indexOf("Post_ID");
    if (idIdx === -1) return null;
    const idRange = sheet.getRange(2, idIdx + 1, lastRow - 1, 1);
    if (typeof idRange.createTextFinder !== "function") return findActivePostMetaById_(targetId, boardId);
    const matches = idRange.createTextFinder(targetId).matchCase(true).matchEntireCell(true).findAll();
    for (let m = 0; m < matches.length; m++) {
        const rowIndex = matches[m].getRow();
        const row = sheet.getRange(rowIndex, 1, 1, lastCol).getValues()[0];
        const meta = buildActivePostMeta_(headers, row, rowIndex, targetId);
        if (meta) return meta;
    }
    return null;
}

/**
 * [v1.14.0] 행 번호 힌트로 글 메타를 읽는다(머리글 1번 + 그 행 1번). 그 행이 그 글(활성)이 아니면 null → 호출한 쪽이 원래 방식으로 다시 찾는다.
 */
function readActivePostMetaAtRow_(sheet, rowIndex, postId) {
    const targetId = String(postId || "").trim();
    const r = Number(rowIndex);
    if (!sheet || typeof sheet.getRange !== "function" || !targetId || !(r >= 2)) return null;
    const headers = readHeaderRow_(sheet);
    if (!headers.length) return null;
    const row = sheet.getRange(r, 1, 1, headers.length).getValues()[0] || [];
    return buildActivePostMeta_(headers, row, r, targetId);
}

function buildActivePostMeta_(headers, row, rowIndex, targetId) {
    const idIdx = headers.indexOf("Post_ID");
    const boardIdx = headers.indexOf("Board_ID");
    const statusIdx = headers.indexOf("Status");
    if (idIdx === -1 || boardIdx === -1) return null;
    if (statusIdx !== -1 && isRowDeleted_(row[statusIdx])) return null;
    if (String(row[idIdx]).trim() !== targetId) return null;
    const bid = String(row[boardIdx]).trim();
    if (!bid) return null;
    const topicIdx = headers.indexOf("Topic");
    const authorIdx = headers.indexOf("Author_ID");
    const approvalIdx = headers.indexOf("Approval");
    const fileIdx = headers.indexOf("File_ID");
    return {
        rowIndex: rowIndex,
        Post_ID: targetId,
        Board_ID: bid,
        Topic: topicIdx !== -1 ? normalizeSheetText_(row[topicIdx]) : "",
        Author_ID: authorIdx !== -1 ? normalizeAuthorIdForCompare_(row[authorIdx]) : "",
        Approval: approvalIdx !== -1 ? normalizePostApproval_(row[approvalIdx]) : "Approved",
        File_ID: fileIdx !== -1 ? normalizeSheetText_(row[fileIdx]) : ""
    };
}

function findActivePostMetaById_(postId, boardId) {
    // [v1.20.1 실측] 행 찾기 도구(TextFinder)로 바꿔 보니 30명 부하에서 1.3초로 전체 읽기(약 0.4초)보다 느렸다 → 전체 읽기 유지.
    return matchContentBoard_(findActivePostMetaByIdIn_(postId, boardId), boardId);
}

function findActivePostMetaByIdIn_(postId, boardId) {
    const targetId = String(postId || "").trim();
    if (!targetId) return null;
    const sheet = contentSheet_("Posts", String(boardId || "").trim() || CONTENT_ALL_BOARDS_);
    if (!sheet) return null;
    const values = sheet.getDataRange().getValues();
    if (values.length <= 1) return null;
    const headers = values[0];
    const idIdx = headers.indexOf("Post_ID");
    const boardIdx = headers.indexOf("Board_ID");
    const topicIdx = headers.indexOf("Topic");
    const authorIdx = headers.indexOf("Author_ID");
    const approvalIdx = headers.indexOf("Approval");
    const statusIdx = headers.indexOf("Status");
    const fileIdx = headers.indexOf("File_ID");
    if (idIdx === -1 || boardIdx === -1) return null;
    for (let i = 1; i < values.length; i++) {
        if (statusIdx !== -1 && isRowDeleted_(values[i][statusIdx])) continue;
        if (String(values[i][idIdx]).trim() === targetId) {
            const bid = String(values[i][boardIdx]).trim();
            if (!bid) return null;
            return {
                rowIndex: i + 1,
                Post_ID: targetId,
                Board_ID: bid,
                Topic: topicIdx !== -1 ? normalizeSheetText_(values[i][topicIdx]) : "",
                Author_ID: authorIdx !== -1 ? normalizeAuthorIdForCompare_(values[i][authorIdx]) : "",
                Approval: approvalIdx !== -1 ? normalizePostApproval_(values[i][approvalIdx]) : "Approved",
                File_ID: fileIdx !== -1 ? normalizeSheetText_(values[i][fileIdx]) : ""
            };
        }
    }
    return null;
}

/**
 * 시트의 Comments 행에서 활성(Active) Comment_ID와 활성 부모 게시글 메타를 함께 읽는다.
 */
function findActiveCommentMetaById_(commentId, boardId) {
    return matchContentBoard_(findActiveCommentMetaByIdIn_(commentId, boardId), boardId);
}

function findActiveCommentMetaByIdIn_(commentId, boardId) {
    const targetId = String(commentId || "").trim();
    if (!targetId) return null;
    const sheet = contentSheet_("Comments", String(boardId || "").trim() || CONTENT_ALL_BOARDS_);
    if (!sheet) return null;
    const values = sheet.getDataRange().getValues();
    if (values.length <= 1) return null;
    const headers = values[0];
    const idIdx = headers.indexOf("Comment_ID");
    const postIdx = headers.indexOf("Post_ID");
    const boardIdx = headers.indexOf("Board_ID");
    const statusIdx = headers.indexOf("Status");
    if (idIdx === -1) return null;
    for (let i = 1; i < values.length; i++) {
        if (statusIdx !== -1 && isRowDeleted_(values[i][statusIdx])) continue;
        if (String(values[i][idIdx]).trim() === targetId) {
            const postId = postIdx !== -1 ? String(values[i][postIdx]).trim() : "";
            if (postId) {
                const postMeta = findActivePostMetaById_(postId, boardId);
                if (!postMeta) return null;
                return {
                    rowIndex: i + 1,
                    Comment_ID: targetId,
                    Post_ID: postId,
                    Board_ID: postMeta.Board_ID,
                    postMeta: postMeta
                };
            }
            const commentBoardId = boardIdx !== -1 ? String(values[i][boardIdx]).trim() : "";
            if (!commentBoardId) return null;
            return {
                rowIndex: i + 1,
                Comment_ID: targetId,
                Post_ID: "",
                Board_ID: commentBoardId,
                postMeta: null
            };
        }
    }
    return null;
}

/**
 * 요청자가 해당 활성 게시글을 볼 수 있는지(숨긴 주제·승인 대기 범위) 판정한다.
 * 볼 수 없는 글이면 NOT_FOUND를 반환해 글의 존재 자체를 노출하지 않는다.
 */
function checkPostVisibilityForViewer_(postMeta, writeAuth) {
    if (!postMeta) {
        return {
            ok: false,
            error: { success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." }
        };
    }
    if (writeAuth && writeAuth.isAdmin) {
        return { ok: true, isPending: postMeta.Approval === "Pending", isOwner: false };
    }
    const hiddenTopics = getHiddenTopicSetForBoard_(postMeta.Board_ID);
    if (hiddenTopics[normalizeSheetText_(postMeta.Topic)]) {
        return {
            ok: false,
            error: { success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." }
        };
    }
    const isPending = normalizePostApproval_(postMeta.Approval) === "Pending";
    const actorId = resolveAuthorFromSession_(writeAuth).authorId;
    const isOwner = Boolean(actorId && postMeta.Author_ID && actorId === postMeta.Author_ID);
    if (isPending && !isOwner) {
        return {
            ok: false,
            error: { success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." }
        };
    }
    return { ok: true, isPending: isPending, isOwner: isOwner };
}

/**
 * 시트의 Posts 행에서 활성(Active) Post_ID로 소속 Board_ID를 조회한다.
 * Deleted 행은 없는 글로 취급한다.
 */
function findBoardIdByPostId_(postId) {
    const meta = findActivePostMetaById_(postId);
    return meta ? meta.Board_ID : null;
}

/**
 * 시트의 Comments 행에서 활성(Active) Comment_ID로 소속 Post_ID -> 활성 Posts 행의 Board_ID를 조회한다.
 * 댓글 또는 부모 글이 Deleted이면 null을 반환한다.
 */
function findBoardIdByCommentId_(commentId) {
    const meta = findActiveCommentMetaById_(commentId);
    return meta ? meta.Board_ID : null;
}

/**
 * 해당 보드에서 허용되는 주제인지 판정한다.
 * 허용 집합 = (Topics 시트의 그 보드 활성 주제) ∪ (Posts 시트에서 그 보드 활성 글들이 현재 쓰는 Topic 값, 빈 값 포함).
 * 비관리자는 숨겨진 주제(Is_Hidden=TRUE, TTL 60초 메타 기준)를 허용 집합에서 제외한다.
 * 다른 보드에만 존재하는 주제와 Deleted 행은 제외한다. addPost와 movePost가 공통으로 사용한다.
 */
/**
 * [v1.10.0] 글 올리기용 빠른 주제 확인. 60초 주제 메타 캐시(주제 추가·삭제·숨김 때 에포크로 무효화)에서 먼저 찾고,
 * 거기 없을 때만(옛 글에만 남은 주제 등) 시트를 읽는 원래 검사로 넘어간다. 잠금 안에서 Posts 전체 읽기를 피한다.
 */
function isAllowedTopicForBoardFast_(boardId, topicName, isAdmin) {
    const targetBoard = String(boardId || "").trim();
    if (!targetBoard) return false;
    const targetTopic = normalizeSheetText_(topicName);
    let rows = null;
    try { rows = readTopicsMeta_(); } catch (e) { rows = null; }
    if (Array.isArray(rows)) {
        for (let i = 0; i < rows.length; i++) {
            if (rows[i].Board_ID !== targetBoard || rows[i].Topic_Name !== targetTopic) continue;
            if (rows[i].Is_Hidden && !isAdmin) return false;
            return true;
        }
    }
    return isAllowedTopicForBoard_(targetBoard, targetTopic, null, isAdmin);
}

/**
 * [v1.10.0] 새 글의 Sort_Order는 시각(ms x 100)이라 읽기 없이 늘 맨 뒤에 놓인다. 1.8e14 정도라 시트 숫자 정밀도(15자리) 안이고,
 * 옛 값(1,000,000 단위)보다 항상 크며, 끌어 옮기기의 사이값·다시 매기기 규칙은 그대로 쓴다.
 * [v1.20.2] 잠금 안에서 부르는 순서 값. 잠금을 쥔 동안에는 시각이 앞사람보다 늦으므로 기억본 읽기·쓰기 없이 시각만 쓴다.
 * 같은 실행 안에서는 늘 커지고, 다른 서버의 시계가 몇 ms 어긋나도 글이 거의 같은 자리에 놓일 뿐이다(값이 같으면 원래 정렬 규칙대로).
 */
let POST_SORT_LAST_LOCAL_ = 0;
function nextPostSortOrderLocked_() {
    let next = Date.now() * 100;
    if (next <= POST_SORT_LAST_LOCAL_) next = POST_SORT_LAST_LOCAL_ + 1;
    POST_SORT_LAST_LOCAL_ = next;
    return next;
}

function isAllowedTopicForBoard_(boardId, topicName, postsValues, isAdmin) {
    const targetBoard = String(boardId || "").trim();
    if (!targetBoard) return false;
    const targetTopic = normalizeSheetText_(topicName);

    if (!isAdmin) {
        const hiddenTopics = getHiddenTopicSetForBoard_(targetBoard);
        if (hiddenTopics[targetTopic]) {
            return false;
        }
    }

    // 1. Topics 시트의 해당 보드 활성 주제 확인
    const tSheet = getSheet_("Topics");
    if (tSheet) {
        const tValues = tSheet.getDataRange().getValues();
        if (tValues.length > 1) {
            const tHeaders = tValues[0];
            const tBoardIdx = tHeaders.indexOf("Board_ID");
            const tTopicIdx = tHeaders.indexOf("Topic_Name");
            const tStatusIdx = tHeaders.indexOf("Status");
            const tHiddenIdx = tHeaders.indexOf("Is_Hidden");
            if (tBoardIdx !== -1 && tTopicIdx !== -1) {
                for (let i = 1; i < tValues.length; i++) {
                    if (tStatusIdx !== -1 && isRowDeleted_(tValues[i][tStatusIdx])) continue;
                    if (!isAdmin && tHiddenIdx !== -1 && normalizeSheetText_(tValues[i][tHiddenIdx]).toUpperCase() === "TRUE") continue;
                    if (String(tValues[i][tBoardIdx]).trim() === targetBoard &&
                        normalizeSheetText_(tValues[i][tTopicIdx]) === targetTopic) {
                        return true;
                    }
                }
            }
        }
    }

    // 2. Posts 시트에서 해당 보드 활성 글들이 현재 쓰는 Topic 값 확인 (빈 값 포함)
    let pValues = Array.isArray(postsValues) ? postsValues : null;
    if (!pValues) {
        const pSheet = contentSheet_("Posts", targetBoard);
        if (pSheet) {
            pValues = pSheet.getDataRange().getValues();
        }
    }
    if (pValues && pValues.length > 1) {
        const pHeaders = pValues[0];
        const pBoardIdx = pHeaders.indexOf("Board_ID");
        const pTopicIdx = pHeaders.indexOf("Topic");
        const pStatusIdx = pHeaders.indexOf("Status");
        if (pBoardIdx !== -1 && pTopicIdx !== -1) {
            for (let i = 1; i < pValues.length; i++) {
                if (pStatusIdx !== -1 && isRowDeleted_(pValues[i][pStatusIdx])) {
                    continue;
                }
                if (String(pValues[i][pBoardIdx]).trim() === targetBoard &&
                    normalizeSheetText_(pValues[i][pTopicIdx]) === targetTopic) {
                    return true;
                }
            }
        }
    }

    return false;
}

/**
 * 쓰기 액션용 보드 읽기 게이트 검사 (보드 존재 -> 숨김이면 admin -> view grant -> board grant).
 * 6시간 원본 캐시가 아니라 TTL 60초 보드 메타 캐시(findBoardMeta_)로만 판정한다.
 */
function checkBoardAccessForWrite_(writeAuth, boardId) {
    const targetId = String(boardId || "").trim();
    const boardMeta = targetId ? findBoardMeta_(targetId) : null;
    if (!boardMeta) {
        return {
            ok: false,
            error: { success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." }
        };
    }
    if (writeAuth.isAdmin) {
        return { ok: true, board: boardMeta };
    }
    const isHidden = String(boardMeta.Is_Visible || "").trim().toUpperCase() === "FALSE";
    if (isHidden) {
        return {
            ok: false,
            error: { success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." }
        };
    }
    if (!hasValidViewGrant_(writeAuth.session)) {
        return {
            ok: false,
            error: {
                success: false,
                code: "LOCKED",
                locked: "view",
                message: "보기 암호 확인이 필요합니다."
            }
        };
    }
    if (!hasValidBoardGrant_(writeAuth.session, targetId, boardMeta.Board_Password)) {
        return {
            ok: false,
            error: {
                success: false,
                code: "LOCKED",
                locked: "board",
                message: "프로젝트 암호 확인이 필요합니다."
            }
        };
    }
    return { ok: true, board: boardMeta };
}

/**
 * 로비 조회 핸들러 (getLobbyData).
 * 보드 목록은 TTL 60초 보드 메타 캐시(readBoardsMeta_)를 사용한다.
 */
function handleGetLobbyData_(data) {
    perfLap_("before");
    const auth = resolveWriteSession_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }
    perfLap_("auth");

    const authState = getSettingsWithAuthState_();
    const identity = buildPublicIdentity_(auth.session.identity);
    // [v1.23.0] 교사가 이름을 바꿨으면 로그인해 둔 학생 화면에도 새 이름을 보낸다.
    if (identity && auth.student && auth.student.userName) identity.userName = auth.student.userName;
    const settings = buildSafeSettingsFromRaw_(authState.settings);
    perfLap_("settings");

    if (!auth.isAdmin && !hasValidViewGrant_(auth.session)) {
        return JSONResponse_({
            success: true,
            locked: "view",
            identity: identity,
            settings: settings
        });
    }

    // [성능] 데이터를 읽기 전 버전을 함께 보낸다. 화면은 이것을 동기화 기준으로 삼아
    // 첫 자동 확인에서 같은 로비를 다시 받지 않는다. 읽는 도중 바뀌면 다음 확인에서 버전이 달라 다시 받는다.
    const versionsAtRead = { lobbyVersion: getOrInitVersion_(VER_LOBBY_KEY) };
    perfLap_("version");
    const boardsMeta = readBoardsMeta_();
    perfLap_("boardsMeta");
    const studentLobbyOff = isStudentLobbyOff_(authState.settings);
    const filteredBoards = boardsMeta.filter(function (b) {
        if (auth.isAdmin) return true;
        if (studentLobbyOff) return false;
        // [v1.24.0] 링크로만 여는 프로젝트는 이름도 로비로 내보내지 않는다.
        return String(b.Is_Visible || "").trim().toUpperCase() !== "FALSE" && !isBoardLinkOnly_(b);
    });
    const countsByBoard = readLobbyBoardCounts_(boardsMeta);
    perfLap_("counts");
    const visibleBoards = filteredBoards.map(function (b) {
        const masked = maskBoard_(b);
        const bid = String(b.Board_ID || "").trim();
        const canSeeCounts = auth.isAdmin || !masked.hasPassword || hasValidBoardGrant_(auth.session, bid, b.Board_Password);
        if (!canSeeCounts) {
            masked.postCount = null;
            masked.topicCount = null;
            masked.latestPostAt = null;
            masked.recentPostTimes = null;
            masked.coverFileId = null;
            masked.coverThumbUrl = null;
        } else {
            const c = countsByBoard[bid];
            masked.postCount = c ? (auth.isAdmin ? c.adminPosts : c.publicPosts) : 0;
            masked.topicCount = c ? (auth.isAdmin ? c.adminTopics : c.publicTopics) : 0;
            const latestTs = c ? (auth.isAdmin ? c.adminLatestTs : c.publicLatestTs) : 0;
            masked.latestPostAt = latestTs > 0 ? new Date(latestTs).toISOString() : null;
            masked.recentPostTimes = c ? (auth.isAdmin ? c.adminTimes : c.publicTimes) : [];
            const coverInfo = resolveBoardCoverForLobby_(b, c);
            masked.coverFileId = coverInfo.fileId;
            masked.coverThumbUrl = coverInfo.thumbUrl;
            if (auth.isAdmin) {
                masked.policy = extractBoardPolicy_(b);
                masked.pendingCount = c ? c.pendingCount : 0;
                masked.coverSetting = coverInfo.setting;
                masked.coverSource = coverInfo.source;
                masked.autoCoverFileId = coverInfo.autoFileId;
                masked.autoCoverThumbUrl = coverInfo.autoFileId ? buildDriveCoverThumbUrl_(coverInfo.autoFileId, 640) : null;
            }
        }
        return masked;
    });

    perfLap_("build");
    return JSONResponse_({
        success: true,
        identity: identity,
        settings: settings,
        boards: visibleBoards,
        versions: versionsAtRead
    });
}

/**
 * 단일 보드 조회 핸들러 (getBoardData).
 * 검사 순서: 보드 존재 -> 숨김이면 admin -> view grant -> board grant (모두 TTL 60초 메타 캐시 기준).
 * 6시간 콘텐츠 원본 캐시(readBoardContentRaw_)는 모든 게이트를 통과한 뒤에만 읽는다.
 */
function handleGetBoardData_(data) {
    perfLap_("before");
    const auth = resolveWriteSession_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }
    perfLap_("auth");

    const boardId = String((data && data.boardId) || "").trim();
    const boardMeta = boardId ? findBoardMeta_(boardId) : null;
    perfLap_("boardMeta");
    if (!boardMeta) {
        return JSONResponse_({
            success: false,
            code: "NOT_FOUND",
            message: "프로젝트를 찾을 수 없습니다."
        });
    }

    const isHidden = String(boardMeta.Is_Visible || "").trim().toUpperCase() === "FALSE";
    if (isHidden && !auth.isAdmin) {
        return JSONResponse_({
            success: false,
            code: "NOT_FOUND",
            message: "프로젝트를 찾을 수 없습니다."
        });
    }

    if (!auth.isAdmin) {
        if (!hasValidViewGrant_(auth.session)) {
            return JSONResponse_({
                success: true,
                locked: "view"
            });
        }
        if (!hasValidBoardGrant_(auth.session, boardId, boardMeta.Board_Password)) {
            return JSONResponse_({
                success: true,
                locked: "board",
                board: {
                    Board_ID: boardMeta.Board_ID,
                    Board_Name: boardMeta.Board_Name,
                    hasPassword: true
                }
            });
        }
    }

    perfLap_("grants");
    // [성능] 읽기 전 버전(로비 버전 판단은 getLobbyData와 같은 이유).
    const versionsAtRead = {
        lobbyVersion: getOrInitVersion_(VER_LOBBY_KEY),
        boardVersion: getOrInitVersion_(VER_BOARD_PREFIX + boardId)
    };
    perfLap_("version");
    const contentRaw = readBoardContentRaw_(boardId) || { topics: [], posts: [], comments: [], reactionsByPost: {} };
    perfLap_("content");
    const boardResponse = buildBoardResponse_({
        board: boardMeta,
        topics: contentRaw.topics,
        posts: contentRaw.posts,
        comments: contentRaw.comments,
        reactionsByPost: contentRaw.reactionsByPost || {}
    }, auth.session);
    if (boardResponse && typeof boardResponse === "object") {
        boardResponse.versions = versionsAtRead;
        // [v1.24.0] 링크로 바로 들어온 화면도 참여 방식·학생 로비 설정을 알아야 한다.
        boardResponse.settings = buildSafeSettingsFromRaw_(getSettingsWithAuthState_().settings);
    }
    perfLap_("build");
    return JSONResponse_(boardResponse);
}

/**
 * 보드 암호 검증 핸들러 (verifyBoardPassword).
 * 성공 시 세션에 grants.boards[boardId] = 현재 세대 번호 추가 (최대 50개, 오래된 것부터 제거).
 */
function handleVerifyBoardPassword_(data) {
    const auth = resolveWriteSession_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const boardId = String((data && data.boardId) || "").trim();
    if (!boardId) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }

    const rlKey = "RL_BOARD_" + boardId;
    const rlPerson = rateLimitPersonKey_(auth.session);
    const rl = checkSharedRateLimit_(rlKey, rlPerson, RATE_LIMIT_SHARED_MAX);
    if (!rl.allowed) {
        return JSONResponse_({
            success: false,
            code: "RATE_LIMITED",
            retryAfterSec: rl.retryAfterSec,
            message: "시도 횟수가 너무 많습니다. 잠시 후 다시 시도해 주세요."
        });
    }

    const boardMeta = findBoardMeta_(boardId);
    if (!boardMeta) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }

    const isHidden = String(boardMeta.Is_Visible || "").trim().toUpperCase() === "FALSE";
    if (isHidden && !auth.isAdmin) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }

    const savedBoardPw = normalizeSheetText_(boardMeta.Board_Password);
    if (savedBoardPw === "") {
        return JSONResponse_({ success: true });
    }

    const inputPassword = String((data && data.password) || "").trim();
    if (constantTimeEquals_(savedBoardPw, inputPassword)) {
        clearRateLimit_(rlKey + "|" + rlPerson);
        const boardGen = syncSecretGeneration_("BOARD_" + boardId, savedBoardPw);
        invalidateBoardGenCache_(boardId);
        const latestSess = readSession_(data.session);
        if (!latestSess) {
            return JSONResponse_({
                success: false,
                code: "SESSION_EXPIRED",
                message: "세션이 만료되었습니다. 다시 접속해 주세요."
            });
        }
        if (!latestSess.grants) latestSess.grants = {};
        if (!latestSess.grants.boards) latestSess.grants.boards = {};
        delete latestSess.grants.boards[boardId];
        latestSess.grants.boards[boardId] = boardGen;
        const boardKeys = Object.keys(latestSess.grants.boards);
        while (boardKeys.length > MAX_BOARD_GRANTS) {
            const oldestKey = boardKeys.shift();
            delete latestSess.grants.boards[oldestKey];
        }
        saveSession_(String(data.session).trim(), latestSess);
        return JSONResponse_({ success: true });
    } else {
        recordSharedRateLimitFailure_(rlKey, rlPerson);
        return JSONResponse_({
            success: false,
            code: "INVALID_CREDENTIALS",
            message: "프로젝트 암호가 틀렸습니다."
        });
    }
}

/**
 * 손님 참여 열쇠 검증 핸들러 (verifyJoinKey).
 * 열쇠 교체 직후 반 전체가 막히지 않도록 시도 제한은 두지 않는다.
 * 성공 시 세션에 grants.join[boardId] = 현재 세대 번호 추가 (최대 50개, 오래된 것부터 제거).
 */
/**
 * [v1.19.0] internal.freshSessionToken: startSession이 같은 요청 안에서 방금 만든 세션(아직 아무도 번호를 모름)이면
 * 로그아웃·로그인과 섞일 일이 없으므로 글 차례 줄(스크립트 잠금)을 기다리지 않고 권한을 적는다.
 * 이 두 번째 인자는 서버 안에서만 넘긴다(화면 요청은 dispatchAction_이 data 하나만 넘긴다).
 */
function handleVerifyJoinKey_(data, internal) {
    const auth = resolveWriteSession_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const boardId = String((data && data.boardId) || "").trim();
    if (!boardId) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }

    const inputKey = String((data && data.joinKey) || "").trim();

    // 잠금 밖 사전 검사: 꺼져 있거나 열쇠가 틀리면 전역 잠금을 잡지 않고 바로 응답한다.
    const preEntry = findActiveRowObject_(getSheet_("Boards"), "Board_ID", boardId);
    if (!preEntry) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }
    const preMeta = preEntry.obj;
    if (String(preMeta.Is_Visible || "").trim().toUpperCase() === "FALSE" && !auth.isAdmin) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }
    if (normalizeSheetText_(preMeta.Join_Key_Required).toUpperCase() !== "TRUE") {
        return JSONResponse_({ success: true, valid: true, required: false });
    }
    const preSavedKey = normalizeSheetText_(preMeta.Join_Key);
    if (!isValidJoinKey_(preSavedKey)) {
        return JSONResponse_({
            success: false,
            code: "FORBIDDEN",
            reason: "join_key_missing",
            message: "선생님이 참여 링크를 준비 중이에요."
        });
    }
    if (!constantTimeEquals_(preSavedKey, inputKey)) {
        return JSONResponse_({
            success: false,
            code: "INVALID_CREDENTIALS",
            reason: "invalid_join_key",
            message: "참여 링크가 바뀌었어요. 선생님께 새 참여 링크를 받아 주세요."
        });
    }

    let resultPayload = null;
    const freshSession = Boolean(internal && internal.freshSessionToken
        && String(internal.freshSessionToken) === String((data && data.session) || ""));
    const applyJoinGrant = function () {
        const liveEntry = freshSession ? preEntry : findActiveRowObject_(getSheet_("Boards"), "Board_ID", boardId);
        if (!liveEntry) {
            resultPayload = { success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." };
            return null;
        }
        const boardMeta = liveEntry.obj;
        const isHidden = String(boardMeta.Is_Visible || "").trim().toUpperCase() === "FALSE";
        if (isHidden && !auth.isAdmin) {
            resultPayload = { success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." };
            return null;
        }

        const required = normalizeSheetText_(boardMeta.Join_Key_Required).toUpperCase() === "TRUE";
        if (!required) {
            resultPayload = { success: true, valid: true, required: false };
            return null;
        }

        const savedKey = normalizeSheetText_(boardMeta.Join_Key);
        if (!isValidJoinKey_(savedKey)) {
            resultPayload = {
                success: false,
                code: "FORBIDDEN",
                reason: "join_key_missing",
                message: "선생님이 참여 링크를 준비 중이에요."
            };
            return null;
        }

        if (!constantTimeEquals_(savedKey, inputKey)) {
            resultPayload = {
                success: false,
                code: "INVALID_CREDENTIALS",
                reason: "invalid_join_key",
                message: "참여 링크가 바뀌었어요. 선생님께 새 참여 링크를 받아 주세요."
            };
            return null;
        }

        // 참여 확인은 세대를 절대 올리지 않고 최신 세대를 읽기만 한다.
        const joinGen = getJoinKeyGen_(boardId, savedKey, { insideLock: true, readOnly: true });
        if (joinGen < 0) {
            resultPayload = {
                success: false,
                code: "INVALID_CREDENTIALS",
                reason: "invalid_join_key",
                message: "참여 링크가 바뀌었어요. 선생님께 새 참여 링크를 받아 주세요."
            };
            return null;
        }

        // 로그아웃·회전으로 이미 사라진 세션이면 다시 저장하지 않는다.
        const latestSess = readSession_(data.session);
        if (!latestSess) {
            resultPayload = {
                success: false,
                code: "SESSION_EXPIRED",
                message: "세션이 만료되었습니다. 다시 접속해 주세요."
            };
            return null;
        }
        if (!latestSess.grants) latestSess.grants = {};
        if (!latestSess.grants.join) latestSess.grants.join = {};
        delete latestSess.grants.join[boardId];
        latestSess.grants.join[boardId] = { gen: joinGen, fp: computeFingerprint_(savedKey) };
        const joinKeys = Object.keys(latestSess.grants.join);
        while (joinKeys.length > MAX_BOARD_GRANTS) {
            const oldestKey = joinKeys.shift();
            delete latestSess.grants.join[oldestKey];
        }
        saveSession_(String(data.session).trim(), latestSess);
        resultPayload = { success: true, valid: true, required: true };
        return null;
    };
    if (freshSession) {
        perfNote_("joinNoLock", 1);
        applyJoinGrant();
        return JSONResponse_(resultPayload);
    }
    const lockRes = withScriptLock_(applyJoinGrant);
    if (lockRes) return lockRes;
    return JSONResponse_(resultPayload);
}

/**
 * 교사용 참여 링크 정보 조회 (getJoinLink).
 * 열쇠가 없거나 손상된 경우 잠금 안에서 새 열쇠를 만들어 저장·반환한다.
 */
function handleGetJoinLink_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }
    const boardId = String((data && data.boardId) || "").trim();
    if (!boardId) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }

    let resultKey = "";
    let resultRequired = false;
    const lockRes = withScriptLock_(function () {
        const sheet = getSheet_("Boards");
        const rowIndex = findActiveRowIndex_(sheet, "Board_ID", boardId);
        if (rowIndex === -1) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }
        const headers = ensureColumns_(sheet, BOARD_JOIN_COLUMNS);
        const reqIdx = headers.indexOf("Join_Key_Required");
        const keyIdx = headers.indexOf("Join_Key");
        const rowVals = sheet.getRange(rowIndex, 1, 1, headers.length).getValues()[0];
        resultRequired = normalizeSheetText_(reqIdx !== -1 ? rowVals[reqIdx] : "").toUpperCase() === "TRUE";
        let currentKey = normalizeSheetText_(keyIdx !== -1 ? rowVals[keyIdx] : "");
        if (!isValidJoinKey_(currentKey)) {
            currentKey = generateJoinKey_();
            if (keyIdx !== -1) {
                sheet.getRange(rowIndex, keyIdx + 1).setValue("'" + currentKey);
            }
            SpreadsheetApp.flush();
            syncSecretGenerationNoLock_("JOIN_" + boardId, currentKey);
            runBestEffortCacheSteps_("getJoinLink 열쇠 생성 후 캐시 무효화", [
                function () { invalidateBoardsMetaCache_(); },
                function () { clearCache_({ skipFlush: true }); },
                function () { bumpBoardVersion_(boardId); }
            ]);
        } else {
            // 시트 직접 편집 뒤 onEdit 트리거가 빠졌을 때 교사가 공유 창을 열면 세대 상태를 회복한다.
            syncSecretGenerationNoLock_("JOIN_" + boardId, currentKey);
        }
        resultKey = currentKey;
        return null;
    });
    if (lockRes) return lockRes;
    return JSONResponse_({
        success: true,
        boardId: boardId,
        requireJoinKey: resultRequired,
        joinKey: resultKey
    });
}

/**
 * 교사용 참여 링크 새로 만들기 (rotateJoinKey).
 * 새 열쇠를 발급하고 같은 잠금 안에서 세대 번호를 올려 이전 참여 링크를 무효화한다.
 */
function handleRotateJoinKey_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }
    const boardId = String((data && data.boardId) || "").trim();
    if (!boardId) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }

    let newKey = "";
    let resultRequired = false;
    const lockRes = withScriptLock_(function () {
        const sheet = getSheet_("Boards");
        const rowIndex = findActiveRowIndex_(sheet, "Board_ID", boardId);
        if (rowIndex === -1) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }
        const headers = ensureColumns_(sheet, BOARD_JOIN_COLUMNS);
        const reqIdx = headers.indexOf("Join_Key_Required");
        const keyIdx = headers.indexOf("Join_Key");
        const rowVals = sheet.getRange(rowIndex, 1, 1, headers.length).getValues()[0];
        resultRequired = normalizeSheetText_(reqIdx !== -1 ? rowVals[reqIdx] : "").toUpperCase() === "TRUE";
        newKey = generateJoinKey_();
        if (keyIdx !== -1) {
            sheet.getRange(rowIndex, keyIdx + 1).setValue("'" + newKey);
        }
        SpreadsheetApp.flush();
        syncSecretGenerationNoLock_("JOIN_" + boardId, newKey);
        runBestEffortCacheSteps_("rotateJoinKey 커밋 후 캐시 무효화", [
            function () { invalidateBoardsMetaCache_(); },
            function () { clearCache_({ skipFlush: true }); },
            function () { bumpBoardVersion_(boardId); }
        ]);
        return null;
    });
    if (lockRes) return lockRes;
    return JSONResponse_({
        success: true,
        boardId: boardId,
        requireJoinKey: resultRequired,
        joinKey: newKey
    });
}

/**
 * 교사용 학생 비밀번호 초기화: 6자리 숫자 임시 비밀번호를 평문 저장하고 Users 캐시를 비웁니다.
 */
function handleResetStudentPassword_(data) {
    const auth = requireAdmin_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const targetUserId = String((data && data.userId) || "").trim();
    if (!targetUserId) {
        return JSONResponse_({ success: false, message: "초기화할 학생 ID가 필요합니다." });
    }

    return withScriptLock_(function () {
        const sheet = getSheet_("Users");
        if (!sheet) {
            return JSONResponse_({ success: false, message: "Users 시트를 찾을 수 없습니다." });
        }
        const values = sheet.getDataRange().getValues();
        if (values.length <= 1) {
            return JSONResponse_({ success: false, message: "학생 계정을 찾을 수 없습니다." });
        }
        const headers = values[0];
        const idIdx = headers.indexOf("User_ID");
        const pwIdx = headers.indexOf("Password");
        if (idIdx === -1 || pwIdx === -1) {
            return JSONResponse_({ success: false, message: "Users 시트 컬럼이 올바르지 않습니다." });
        }

        let targetRow = -1;
        let currentPw = "";
        for (let i = 1; i < values.length; i++) {
            if (normalizeSheetText_(values[i][idIdx]) === targetUserId) {
                targetRow = i + 1;
                currentPw = normalizeSheetText_(values[i][pwIdx]);
                break;
            }
        }
        if (targetRow === -1) {
            return JSONResponse_({ success: false, message: "학생 계정을 찾을 수 없습니다." });
        }

        let tempPassword = String(Math.floor(100000 + Math.random() * 900000));
        if (tempPassword === currentPw) {
            tempPassword = String(Math.floor(100000 + Math.random() * 900000));
        }

        sheet.getRange(targetRow, pwIdx + 1).setValue("'" + tempPassword);
        SpreadsheetApp.flush();
        invalidateUsersCache_();

        return JSONResponse_({
            success: true,
            tempPassword: tempPassword,
            message: "임시 비밀번호가 발급되었습니다."
        });
    });
}

/**
 * 지정된 시트 객체를 빠르게 조회합니다.
 */
/**
 * [v1.14.1] 쓰기 잠금 안의 시트 왕복을 줄이려고 Sheets 고급 서비스(Sheets API)로 읽기를 한 번에 묶고 한 줄 붙이기도 한 번에 한다.
 * - 서비스가 꺼져 있으면(편집기 "서비스"에서 지우면) 원래 방식(SpreadsheetApp)으로만 동작한다. 되돌리는 스위치 역할.
 * - 읽기가 실패하면 원래 방식으로 읽고, 쓰기가 분당 한도(429)에 걸리면(아무것도 안 쓴 상태) 원래 방식으로 쓴다.
 * - 그 밖의 쓰기 오류는 던진다(썼는지 모르는 상태에서 다시 쓰면 중복될 수 있음).
 * - 머리글은 캐시하지 않고 매번 새로 읽는다.
 */
// [v1.14.1] 글·댓글 저장에 Sheets API를 쓸지 정하는 스위치. false로 바꾸면 다른 기능은 그대로 두고 원래 방식(SpreadsheetApp)으로만 저장한다.
// (appsscript.json의 Sheets 서비스 줄은 남아 있어도 해가 없다. 완전히 빼려면 그 줄도 지운다.)
const USE_SHEETS_API_FOR_WRITES = true;
const SHEETS_API_OFF_CACHE_KEY_ = "SHEETS_API_OFF";
const SHEETS_API_OFF_TTL_SEC_ = 600;

function sheetsApiAvailable_() {
    if (!USE_SHEETS_API_FOR_WRITES) return false;
    if (!(typeof Sheets !== "undefined" && Sheets && Sheets.Spreadsheets && Sheets.Spreadsheets.Values)) return false;
    // [v1.14.1] 이 사본에서 API가 안 켜져 있는 등으로 실패했으면 10분 동안은 바로 원래 방식으로 간다(실패 시도 시간 아끼기).
    try {
        if (CacheService.getScriptCache().get(SHEETS_API_OFF_CACHE_KEY_)) {
            perfNote_("apiOff", 1);
            return false;
        }
    } catch (e) {}
    return true;
}

// 분당 한도 초과는 잠깐이라 기억하지 않는다. 그 밖의 실패만 10분 기억한다.
function rememberSheetsApiOff_(err) {
    if (isSheetsQuotaError_(err)) return;
    try { CacheService.getScriptCache().put(SHEETS_API_OFF_CACHE_KEY_, "1", SHEETS_API_OFF_TTL_SEC_); } catch (e) {}
}

function isSheetsQuotaError_(err) {
    const m = String(err && err.message || err || "");
    return /429|quota|rate limit|RESOURCE_EXHAUSTED|Too many requests/i.test(m);
}

function sheetsApiBatchGet_(ssId, ranges) {
    try {
        const res = Sheets.Spreadsheets.Values.batchGet(ssId, {
            ranges: ranges,
            valueRenderOption: "UNFORMATTED_VALUE",
            dateTimeRenderOption: "FORMATTED_STRING"
        });
        perfNote_("apiRead", 1);
        return (res.valueRanges || []).map(vr => vr.values || []);
    } catch (err) {
        perfNote_(isSheetsQuotaError_(err) ? "apiReadQuota" : "apiReadError", 1);
        rememberSheetsApiOff_(err);
        console.error("Sheets API 읽기 실패(원래 방식으로): ", err);
        return null;
    }
}

function rowsToActiveRowObject_(values, idColumnName, targetIdValue) {
    if (!values || values.length <= 1) return null;
    const headers = values[0] || [];
    const idIndex = headers.indexOf(idColumnName);
    if (idIndex === -1) return null;
    const statusIdx = headers.indexOf("Status");
    const targetStr = String(targetIdValue || "").trim();
    for (let i = 1; i < values.length; i++) {
        const row = values[i] || [];
        if (statusIdx !== -1 && isRowDeleted_(row[statusIdx] === undefined ? "" : row[statusIdx])) continue;
        if (String(row[idIndex] === undefined ? "" : row[idIndex]).trim() === targetStr) {
            const obj = {};
            for (let c = 0; c < headers.length; c++) obj[headers[c]] = row[c] === undefined ? "" : row[c];
            return { rowIndex: i + 1, obj: obj };
        }
    }
    return null;
}

function trimHeaderRow_(row) {
    const r = (row || []).slice();
    while (r.length && (r[r.length - 1] === "" || r[r.length - 1] === null || r[r.length - 1] === undefined)) r.pop();
    return r;
}

/** A열 값 목록(Sheets API 결과)으로 마지막 내용 행 번호를 구한다(끝의 빈 행은 API가 이미 빼고 준다). */
function lastRowFromColumnValues_(colValues) {
    return Math.max(1, (colValues || []).length);
}

/**
 * [v1.14.1] 한 줄 붙이기. 붙일 자리는 마지막 내용 행 바로 아래로 직접 정한다(중간 빈 행 앞에 끼어들지 않게).
 * 성공 true, 분당 한도 초과(아무것도 안 씀)면 false, 그 밖의 오류는 던진다(중복 저장 방지).
 */
function sheetsApiAppendRow_(ssId, sheetName, row, lastRow) {
    const anchor = Math.max(1, Number(lastRow) || 1);
    try {
        Sheets.Spreadsheets.Values.append({ values: [row] }, ssId, a1SheetName_(sheetName) + "!A" + anchor + ":A" + anchor, {
            valueInputOption: "USER_ENTERED",
            insertDataOption: "INSERT_ROWS"
        });
        perfNote_("apiWrite", 1);
        return true;
    } catch (err) {
        if (isSheetsQuotaError_(err)) {
            perfNote_("apiWriteQuota", 1);
            return false;
        }
        rememberSheetsApiOff_(err);
        throw err;
    }
}

function getSheet_(name) {
    return getSpreadsheet_().getSheetByName(name);
}

/**
 * [v1.20.0 0단계] 글·댓글·하트 탭은 모두 이 함수로 연다(주제·프로젝트·설정 탭은 그대로 getSheet_).
 * 지금은 모든 프로젝트가 함께 쓰는 공용 탭을 돌려준다. 프로젝트마다 탭을 나누게 되면 이 함수와
 * readContentRows_만 바꾸면 되도록, 부르는 쪽은 프로젝트 번호를 넘긴다.
 * - boardId: 그 프로젝트 하나만 다룰 때의 프로젝트 번호
 * - CONTENT_ALL_BOARDS_: 여러 프로젝트를 함께 다루는 곳(로비 글 수, 학생 목록, 휴지통, 첨부 정리 등). 나눌 때 다시 손볼 곳.
 */
const CONTENT_ALL_BOARDS_ = "*all*";
const CONTENT_SHEET_KINDS_ = ["Posts", "Comments", "Reactions"];

function contentSheetName_(kind, boardId) {
    if (CONTENT_SHEET_KINDS_.indexOf(kind) === -1) throw new Error("내용 탭 종류가 아님: " + kind);
    return kind;
}

function contentSheet_(kind, boardId) {
    return getSheet_(contentSheetName_(kind, boardId));
}

/** 요청에 실린 프로젝트 번호(없으면 ""). 글·댓글 찾기에 넘겨 다른 프로젝트 글은 없는 것으로 본다. */
function requestBoardId_(data) {
    return String((data && data.boardId) || "").trim();
}

/** 여러 프로젝트에 걸친 정리 작업용: 그 종류의 내용 탭을 모두 돌려준다(지금은 공용 탭 하나). */
function allContentSheets_(kind) {
    const sh = contentSheet_(kind, CONTENT_ALL_BOARDS_);
    return sh ? [sh] : [];
}

/**
 * 그 종류의 줄을 객체로 읽는다. boardIds가 배열이면 그 프로젝트들만 필요하다는 뜻이고, 없으면 전체.
 * 지금은 공용 탭 전체를 돌려주므로 부르는 쪽이 지금처럼 Board_ID로 거른다.
 */
function readContentRows_(kind, boardIds) {
    const sheets = allContentSheets_(kind);
    if (sheets.length === 1) return getSheetDataAsObjects_(sheets[0]);
    let rows = [];
    sheets.forEach(function (sh) { rows = rows.concat(getSheetDataAsObjects_(sh)); });
    return rows;
}

/** Sheets API 범위용: 탭 이름에 영문·숫자·밑줄 말고 다른 글자가 있으면 작은따옴표로 감싼다. */
function a1SheetName_(name) {
    const n = String(name || "");
    return /^[A-Za-z0-9_]+$/.test(n) ? n : "'" + n.replace(/'/g, "''") + "'";
}

/** 내용 탭의 Sheets API 범위. 예: contentRange_("Posts", boardId, "1:1") */
function contentRange_(kind, boardId, a1) {
    return a1SheetName_(contentSheetName_(kind, boardId)) + "!" + a1;
}

/** onEdit 등에서 탭 이름이 어느 내용 탭인지 알아낸다. 아니면 "". */
function contentKindOfSheetName_(sheetName) {
    const name = String(sheetName || "");
    return CONTENT_SHEET_KINDS_.indexOf(name) !== -1 ? name : "";
}

/**
 * [v1.14.0] 머리글(1행)을 한 번의 시트 호출로 읽는다(마지막 열 찾기 호출을 줄임). 끝의 빈 칸만 잘라 낸다(중간 빈 칸은 그대로).
 * 머리글은 캐시하지 않는다: 교사가 시트에서 열을 옮겨도 다음 쓰기부터 바로 맞는 열에 들어가야 한다.
 */
function readHeaderRow_(sheet) {
    const row = sheet.getRange("1:1").getValues()[0] || [];
    let end = row.length;
    while (end > 0 && (row[end - 1] === "" || row[end - 1] === null || row[end - 1] === undefined)) end--;
    return row.slice(0, end);
}

/**
 * 소프트 삭제 상태 판별 유틸: "Deleted" 외의 값(빈 칸 포함)은 모두 Active로 본다.
 */
function isRowDeleted_(statusVal) {
    return normalizeSheetText_(statusVal) === "Deleted";
}

function isRowActive_(statusVal) {
    return !isRowDeleted_(statusVal);
}

/**
 * 시트 끝에 필요한 컬럼들이 없으면 기존 컬럼 순서를 유지한 채 추가한다(기존 행은 빈 칸 유지).
 */
function ensureColumns_(sheet, columnNames, existingHeadersOpt) {
    if (!sheet || !Array.isArray(columnNames)) return [];
    // 넘겨받은 머리글에 필요한 열이 모두 있을 때만 빠른 경로로 시트 읽기를 건너뛴다.
    // 하나라도 없으면 시트에서 실제 머리글을 다시 읽어 오래된 값으로 덮어쓰지 않는다.
    if (Array.isArray(existingHeadersOpt) && existingHeadersOpt.length > 0) {
        let allPresent = true;
        for (let i = 0; i < columnNames.length; i++) {
            if (existingHeadersOpt.indexOf(columnNames[i]) === -1) {
                allPresent = false;
                break;
            }
        }
        if (allPresent) {
            return existingHeadersOpt.slice();
        }
    }
    const lastCol = sheet.getLastColumn();
    if (lastCol <= 0) return [];
    const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    for (let i = 0; i < columnNames.length; i++) {
        const colName = columnNames[i];
        if (headers.indexOf(colName) === -1) {
            sheet.getRange(1, headers.length + 1).setValue(colName);
            headers.push(colName);
        }
    }
    return headers;
}

/**
 * 시트가 완전히 비어 있는지(행/열 0개이거나 데이터 범위의 값·수식이 모두 비어 있음) 검사한다.
 * 빈 문자열을 표시하는 수식(=IF(...,"",""))이 하나라도 있으면 빈 탭으로 보지 않는다.
 */
function inspectSheetEmptyState_(sheet) {
    if (!sheet) return { isEmpty: true, hasValues: false, hasFormulas: false };
    const lastRow = sheet.getLastRow();
    const lastCol = sheet.getLastColumn();
    if (lastRow <= 0 || lastCol <= 0) {
        return { isEmpty: true, hasValues: false, hasFormulas: false };
    }
    const range = sheet.getRange(1, 1, lastRow, lastCol);
    const values = range.getValues();
    let hasValues = false;
    for (let r = 0; r < values.length && !hasValues; r++) {
        for (let c = 0; c < values[r].length; c++) {
            const cell = values[r][c];
            if (String(cell === undefined || cell === null ? "" : cell).trim() !== "") {
                hasValues = true;
                break;
            }
        }
    }
    let hasFormulas = false;
    const formulas = typeof range.getFormulas === "function" ? range.getFormulas() : [];
    for (let r = 0; r < formulas.length && !hasFormulas; r++) {
        for (let c = 0; c < formulas[r].length; c++) {
            const f = formulas[r][c];
            if (String(f === undefined || f === null ? "" : f).trim() !== "") {
                hasFormulas = true;
                break;
            }
        }
    }
    return {
        isEmpty: !hasValues && !hasFormulas,
        hasValues: hasValues,
        hasFormulas: hasFormulas
    };
}

function isSheetCompletelyEmpty_(sheet) {
    return inspectSheetEmptyState_(sheet).isEmpty;
}

/**
 * 시트가 없으면 생성하고 기본 머리글을 1행에 기록한다.
 * 시트가 이미 있지만 완전히 비어 있는 경우(getLastRow===0 또는 값·수식 모두 빈 문자열)에만 1행에 머리글을 채우며,
 * 표시 값이 비어 있더라도 수식이 있으면 머리글을 쓰지 않고 console.warn만 남긴다.
 */
function ensureSheetWithHeaders_(ss, sheetName, baseHeaders) {
    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
        sheet = ss.insertSheet(sheetName);
        sheet.getRange(1, 1, 1, baseHeaders.length).setValues([baseHeaders.slice()]);
        return { sheet: sheet, skipColumnMigration: false };
    }
    const state = inspectSheetEmptyState_(sheet);
    if (state.isEmpty) {
        sheet.getRange(1, 1, 1, baseHeaders.length).setValues([baseHeaders.slice()]);
        return { sheet: sheet, skipColumnMigration: false };
    }
    if (!state.hasValues && state.hasFormulas) {
        console.warn("시트 '" + sheetName + "'에 표시 값은 비어 있지만 수식이 존재하여 머리글 자동 기입을 건너뜁니다.");
        return { sheet: sheet, skipColumnMigration: true };
    }
    return { sheet: sheet, skipColumnMigration: false };
}

/**
 * Reactions 시트가 없으면 생성하고 헤더를 보장한다.
 */
function ensureReactionsSheet_(boardId) {
    const ss = getSpreadsheet_();
    return ensureSheetWithHeaders_(ss, contentSheetName_("Reactions", String(boardId || "").trim() || CONTENT_ALL_BOARDS_), REACTIONS_HEADERS).sheet;
}

/**
 * [v1.20.4] 하트마다 부르는 빠른 길: 탭이 있고 머리글 줄이 있으면 그대로 쓴다.
 * ensureReactionsSheet_는 매번 탭 전체의 값과 수식을 읽어 빈 탭인지 살펴(30명 시험에서 하트 하나에 약 1초) 처음 준비할 때만 쓴다.
 */
function reactionsSheetForWrite_(boardId) {
    const existing = contentSheet_("Reactions", String(boardId || "").trim() || CONTENT_ALL_BOARDS_);
    if (existing && typeof existing.getLastRow === "function" && existing.getLastRow() >= 1) return existing;
    return ensureReactionsSheet_(boardId);
}

/**
 * 시트에 소프트 삭제 5개 컬럼이 없으면 기존 컬럼 순서를 유지한 채 끝에 추가한다.
 * 기존 행의 값은 일괄로 채우지 않는다(빈 칸 = Active).
 */
function ensureSoftDeleteColumns_(sheet, existingHeadersOpt) {
    return ensureColumns_(sheet, SOFT_DELETE_COLUMNS, existingHeadersOpt);
}

/**
 * 시트의 지정 행들(1-based rowIndices)에 소프트 삭제 컬럼 값을 기록한다.
 * 이미 Deleted 상태인 행은 건드리지 않는다.
 */
function markRowsSoftDeleted_(sheet, rowIndices, meta) {
    if (!sheet || !rowIndices || rowIndices.length === 0) return 0;
    const headers = ensureSoftDeleteColumns_(sheet);
    const statusIdx = headers.indexOf("Status");
    const delAtIdx = headers.indexOf("Deleted_At");
    const delByIdx = headers.indexOf("Deleted_By");
    const opIdx = headers.indexOf("Delete_Op_ID");
    const rootIdx = headers.indexOf("Deleted_Root");
    if (statusIdx === -1 || delAtIdx === -1 || delByIdx === -1 || opIdx === -1 || rootIdx === -1) {
        return 0;
    }

    const rootSet = meta.rootRowSet || {};
    const deletedAtStr = "'" + String(meta.deletedAt || new Date().toISOString());
    const deletedByStr = "'" + String(meta.deletedBy || "system");
    const opIdStr = "'" + String(meta.opId || "");
    // [v1.13.0] 여러 글을 한 번에 휴지통으로 보낼 때 글마다 따로 되살릴 수 있게 행마다 opId를 줄 수 있다.
    const opIdByRow = meta.opIdByRow || null;
    const contiguous =
        delAtIdx === statusIdx + 1 &&
        delByIdx === statusIdx + 2 &&
        opIdx === statusIdx + 3 &&
        rootIdx === statusIdx + 4;

    /* [v1.13.0] 같은 잠금 안에서 방금 읽은 값을 넘기면 시트를 다시 읽지 않는다(상태 칸 위치는 ensureSoftDeleteColumns_ 뒤와 같아야 함). */
    const values = meta.values && meta.values[0] && meta.values[0].length === headers.length ? meta.values : sheet.getDataRange().getValues();
    let count = 0;
    const seen = {};
    for (let k = 0; k < rowIndices.length; k++) {
        const rowNum = rowIndices[k];
        if (seen[rowNum] || rowNum < 2 || rowNum > values.length) continue;
        seen[rowNum] = true;
        if (isRowDeleted_(values[rowNum - 1][statusIdx])) continue;
        const rootVal = rootSet[rowNum] ? "TRUE" : "";
        const rowOpIdStr = opIdByRow && opIdByRow[rowNum] ? "'" + String(opIdByRow[rowNum]) : opIdStr;
        if (contiguous) {
            sheet.getRange(rowNum, statusIdx + 1, 1, 5).setValues([
                ["Deleted", deletedAtStr, deletedByStr, rowOpIdStr, rootVal]
            ]);
        } else {
            sheet.getRange(rowNum, statusIdx + 1).setValue("Deleted");
            sheet.getRange(rowNum, delAtIdx + 1).setValue(deletedAtStr);
            sheet.getRange(rowNum, delByIdx + 1).setValue(deletedByStr);
            sheet.getRange(rowNum, opIdx + 1).setValue(rowOpIdStr);
            sheet.getRange(rowNum, rootIdx + 1).setValue(rootVal);
        }
        count++;
    }
    return count;
}

/**
 * 시트의 지정 행들(1-based rowIndices)을 Active 상태로 복구하고 삭제 컬럼을 비운다.
 */
function restoreRowsFromTrash_(sheet, rowIndices) {
    if (!sheet || !rowIndices || rowIndices.length === 0) return 0;
    const headers = ensureSoftDeleteColumns_(sheet);
    const statusIdx = headers.indexOf("Status");
    const delAtIdx = headers.indexOf("Deleted_At");
    const delByIdx = headers.indexOf("Deleted_By");
    const opIdx = headers.indexOf("Delete_Op_ID");
    const rootIdx = headers.indexOf("Deleted_Root");
    if (statusIdx === -1) return 0;

    const contiguous =
        delAtIdx === statusIdx + 1 &&
        delByIdx === statusIdx + 2 &&
        opIdx === statusIdx + 3 &&
        rootIdx === statusIdx + 4;

    let count = 0;
    const seen = {};
    for (let k = 0; k < rowIndices.length; k++) {
        const rowNum = rowIndices[k];
        if (seen[rowNum] || rowNum < 2) continue;
        seen[rowNum] = true;
        if (contiguous) {
            sheet.getRange(rowNum, statusIdx + 1, 1, 5).setValues([["Active", "", "", "", ""]]);
        } else {
            sheet.getRange(rowNum, statusIdx + 1).setValue("Active");
            if (delAtIdx !== -1) sheet.getRange(rowNum, delAtIdx + 1).setValue("");
            if (delByIdx !== -1) sheet.getRange(rowNum, delByIdx + 1).setValue("");
            if (opIdx !== -1) sheet.getRange(rowNum, opIdx + 1).setValue("");
            if (rootIdx !== -1) sheet.getRange(rowNum, rootIdx + 1).setValue("");
        }
        count++;
    }
    return count;
}

/**
 * 가벼운 동기화용 버전 값(CacheService 전용, PropertiesService 미사용).
 */
function getOrInitVersion_(cacheKey) {
    const cache = CacheService.getScriptCache();
    let ver = cache.get(cacheKey);
    if (!ver) {
        ver = Utilities.getUuid();
        try {
            cache.put(cacheKey, ver, SESSION_TTL_SEC);
        } catch (e) {}
    }
    return ver;
}

function bumpLobbyVersion_() {
    try {
        CacheService.getScriptCache().put(VER_LOBBY_KEY, Utilities.getUuid(), SESSION_TTL_SEC);
    } catch (e) {}
}

/**
 * [v1.9.7] 글·댓글·좋아요 쓰기 뒤 캐시 무효화를 한 번의 putAll(+removeAll)로 묶는다(잠금 안 시간 줄이기).
 * 하는 일은 예전 단계와 같다: 프로젝트 캐시 세대, 보드 버전, (글이면) 승인 대기 메타·로비 집계 에포크.
 * 묶음이 실패하면 예전 단계를 하나씩 다시 한다.
 */
function invalidateContentWriteCaches_(boardId, opts) {
    const id = String(boardId || "").trim();
    if (!id) return;
    const withPostsMeta = !!(opts && opts.postsMeta);
    // [v1.20.1] 승인된 새 글은 승인 대기 목록을 바꾸지 않는다 → 그 목록은 지우지 않는다(로비 집계만 새로).
    const withPendingMeta = withPostsMeta && !(opts && opts.pendingUnchanged);
    try {
        const cache = CacheService.getScriptCache();
        const values = {};
        values[BOARD_DATA_GEN_PREFIX + id] = Utilities.getUuid();
        values[VER_BOARD_PREFIX + id] = Utilities.getUuid();
        if (withPendingMeta) values[POSTS_META_EPOCH_KEY] = Utilities.getUuid();
        if (withPostsMeta) values[LOBBY_COUNTS_EPOCH_KEY] = Utilities.getUuid();
        cache.putAll(values, SESSION_TTL_SEC);
        if (withPostsMeta) cache.removeAll(withPendingMeta ? [POSTS_META_CACHE_KEY, LOBBY_COUNTS_CACHE_KEY] : [LOBBY_COUNTS_CACHE_KEY]);
    } catch (err) {
        console.error("캐시 묶음 무효화 실패, 하나씩 다시 함 (" + id + "): ", err);
        runBestEffortCacheSteps_("쓰기 후 캐시·버전 갱신(대체)", [
            function () { if (withPendingMeta) invalidatePostsMetaCache_(); },
            function () { clearCache_({ skipFlush: true, boardId: id, lobbyCounts: withPostsMeta }); },
            function () { bumpBoardVersion_(id); }
        ]);
    }
}

function bumpBoardVersion_(boardId) {
    const id = String(boardId || "").trim();
    if (!id) return;
    try {
        CacheService.getScriptCache().put(VER_BOARD_PREFIX + id, Utilities.getUuid(), SESSION_TTL_SEC);
    } catch (e) {}
}

/**
 * Drive 첨부 파일을 안전하게 휴지통으로 보낸다(실패해도 예외를 전파하지 않음).
 */
function trashDriveFileSafe_(fileId) {
    const id = String(fileId || "").trim();
    if (!id) return false;
    try {
        DriveApp.getFileById(id).setTrashed(true);
        return true;
    } catch (e) {
        console.warn("첨부 파일 휴지통 이동 실패 (" + id + "): ", e);
        return false;
    }
}

/**
 * 지정된 시트에서 ID 컬럼명에 해당하는 특정 ID의 1-based 행 번호를 검색합니다.
 */
function findRowIndex_(sheet, idColumnName, targetIdValue) {
    const values = sheet.getDataRange().getValues();
    if (values.length <= 1) return -1;
    
    const headers = values[0];
    const idIndex = headers.indexOf(idColumnName);
    if (idIndex === -1) return -1;

    const targetStr = String(targetIdValue).trim();
    for (let i = 1; i < values.length; i++) {
        if (String(values[i][idIndex]).trim() === targetStr) {
            return i + 1; // 1-based Row Index
        }
    }
    return -1;
}

/**
 * 지정된 시트에서 Status가 Deleted가 아닌(Active 또는 빈 칸) 특정 ID의 1-based 행 번호를 검색합니다.
 */
function findActiveRowIndex_(sheet, idColumnName, targetIdValue) {
    if (!sheet) return -1;
    const values = sheet.getDataRange().getValues();
    if (values.length <= 1) return -1;

    const headers = values[0];
    const idIndex = headers.indexOf(idColumnName);
    if (idIndex === -1) return -1;
    const statusIdx = headers.indexOf("Status");

    const targetStr = String(targetIdValue || "").trim();
    if (!targetStr) return -1;
    for (let i = 1; i < values.length; i++) {
        if (statusIdx !== -1 && isRowDeleted_(values[i][statusIdx])) continue;
        if (String(values[i][idIndex]).trim() === targetStr) {
            return i + 1;
        }
    }
    return -1;
}

/**
 * 지정된 시트에서 활성(Status !== Deleted) 행의 1-based 번호와 헤더 기준 객체를 한 번의 읽기로 반환한다.
 */
function findActiveRowObject_(sheet, idColumnName, targetIdValue) {
    if (!sheet) return null;
    const values = sheet.getDataRange().getValues();
    if (values.length <= 1) return null;

    const headers = values[0] || [];
    const idIndex = headers.indexOf(idColumnName);
    if (idIndex === -1) return null;
    const statusIdx = headers.indexOf("Status");

    const targetStr = String(targetIdValue || "").trim();
    if (!targetStr) return null;
    for (let i = 1; i < values.length; i++) {
        if (statusIdx !== -1 && isRowDeleted_(values[i][statusIdx])) continue;
        if (String(values[i][idIndex]).trim() === targetStr) {
            const obj = {};
            for (let c = 0; c < headers.length; c++) {
                obj[headers[c]] = values[i][c];
            }
            return { rowIndex: i + 1, obj: obj };
        }
    }
    return null;
}

/**
 * [2026-09-14] 삭제 직전 안전 확인.
 * 줄 번호를 읽은 뒤 다른 사용자가 위쪽 줄을 지우면 번호가 밀린다.
 * 지우기 직전에 그 줄의 ID가 여전히 목표 ID인지 다시 확인한다.
 */
function rowStillMatches_(sheet, idColumnName, rowIndex, expectedId) {
    try {
        const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
        const col = headers.indexOf(idColumnName);
        if (col === -1) return false;
        const actual = String(sheet.getRange(rowIndex, col + 1).getValue()).trim();
        return actual === String(expectedId).trim();
    } catch (e) {
        console.error("행 확인 실패: ", e);
        return false;
    }
}

/**
 * [2026-09-14] 파괴적인 쓰기를 직렬화한다.
 * 조회/폴링에는 걸지 않는다. 전체에 걸면 30명 동시 수업에서 대기가 길어진다.
 */
function withScriptLock_(fn) {
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(WRITE_LOCK_WAIT_MS)) {
        return JSONResponse_({ success: false, code: "LOCK_BUSY", message: "서버가 혼잡합니다. 잠시 후 다시 시도해 주세요." });
    }
    try {
        return fn();
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }
}

/**
 * [v1.17.0] 댓글 줄(문서 잠금). 스위치가 꺼져 있거나 문서 잠금을 못 받으면 null(= 스크립트 잠금 하나로 처리).
 */
function getCommentLock_() {
    if (!USE_SEPARATE_COMMENT_LOCK) return null;
    try {
        if (typeof LockService.getDocumentLock !== "function") return null;
        return LockService.getDocumentLock() || null;
    } catch (e) {
        return null;
    }
}

/**
 * [v1.17.0] 학생 댓글 달기 전용. 댓글 줄만 잡는다. 이 안에서는 스크립트 잠금을 잡는 함수를 부르지 않는다.
 * 댓글 줄을 쓸 수 없으면 예전처럼 스크립트 잠금으로 처리한다.
 */
function withCommentLock_(fn) {
    const lock = getCommentLock_();
    if (!lock) return withScriptLock_(fn);
    if (!lock.tryLock(WRITE_LOCK_WAIT_MS)) {
        return JSONResponse_({ success: false, code: "LOCK_BUSY", message: "서버가 혼잡합니다. 잠시 후 다시 시도해 주세요." });
    }
    try {
        return fn();
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }
}

/**
 * [v1.17.0] 댓글이 기대는 것(글·주제·프로젝트의 활성, 댓글 시트의 행·열)을 바꾸는 쓰기 전용.
 * 늘 스크립트 잠금 먼저, 댓글 줄 나중(순서 고정이라 서로 기다리다 멈추지 않는다). 풀 때는 반대 순서.
 */
function acquireScriptAndCommentLocks_(waitMs) {
    const scriptLock = LockService.getScriptLock();
    if (!scriptLock.tryLock(waitMs)) return null;
    const commentLock = getCommentLock_();
    if (commentLock && !commentLock.tryLock(waitMs)) {
        try { scriptLock.releaseLock(); } catch (e) {}
        return null;
    }
    return {
        release: function () {
            if (commentLock) { try { commentLock.releaseLock(); } catch (e) {} }
            try { scriptLock.releaseLock(); } catch (e) {}
        }
    };
}

function withScriptAndCommentLock_(fn) {
    const locks = acquireScriptAndCommentLocks_(WRITE_LOCK_WAIT_MS);
    if (!locks) {
        return JSONResponse_({ success: false, code: "LOCK_BUSY", message: "서버가 혼잡합니다. 잠시 후 다시 시도해 주세요." });
    }
    try {
        return fn();
    } finally {
        locks.release();
    }
}

/**
 * 지정된 시트에서 여러 행을 효율적으로 삭제합니다.
 * rowIndices는 1-based 행 번호 배열입니다. (예: [2, 4, 5, 8, 9, 10])
 */
function deleteRowsInBulk_(sheet, rowIndices) {
    if (!rowIndices || rowIndices.length === 0) return;
    
    // 중복 제거 및 내림차순 정렬 (아래쪽 행부터 지워야 위쪽 행의 인덱스가 바뀌지 않음)
    const sortedIndices = [...new Set(rowIndices)].sort((a, b) => b - a);
    
    let i = 0;
    while (i < sortedIndices.length) {
        let runStart = sortedIndices[i];
        let runLength = 1;
        
        // 연속된 행 찾기
        while (i + 1 < sortedIndices.length && sortedIndices[i] - 1 === sortedIndices[i + 1]) {
            runLength++;
            i++;
        }
        
        const startRow = runStart - runLength + 1;
        sheet.deleteRows(startRow, runLength);
        i++;
    }
}

/**
 * 업로드 허용 MIME 형식 판별 (SVG는 스크립트 위험으로 거부).
 */
function isAllowedUploadMime_(rawMime) {
    const mime = String(rawMime || "").split(";")[0].trim().toLowerCase();
    if (!mime) return false;
    if (mime === "image/svg+xml" || mime.indexOf("image/svg") === 0) return false;
    if (mime.indexOf("image/") === 0) return true;
    if (mime.indexOf("audio/") === 0) return true;
    if (mime.indexOf("video/") === 0) return true;
    if (mime === "application/pdf") return true;
    if (mime === "text/plain" || mime === "text/csv" || mime === "application/csv") return true;
    if (mime === "application/msword") return true;
    if (mime.indexOf("application/vnd.openxmlformats-officedocument.") === 0) return true;
    if (mime.indexOf("application/vnd.ms-") === 0) return true;
    if (mime === "application/x-hwp") return true;
    if (mime === "application/haansofthwp") return true;
    if (mime.indexOf("application/vnd.hancom.") === 0) return true;
    if (mime === "application/zip" || mime === "application/x-zip-compressed") return true;
    return false;
}

/**
 * 바이트 배열(GAS signed byte[])이 특정 오프셋에서 기대 시그니처와 일치하는지 확인한다.
 */
function hasMagicBytes_(bytes, sig, offset) {
    const start = offset || 0;
    if (!bytes || bytes.length < start + sig.length) return false;
    for (let i = 0; i < sig.length; i++) {
        if ((bytes[start + i] & 0xff) !== sig[i]) return false;
    }
    return true;
}

/**
 * BOM 및 앞쪽 공백을 건너뛴 첫 바이트가 '<'(0x3c)인지 확인한다(SVG/HTML/XML 마크업 위장 탐지).
 */
function startsWithMarkupByte_(bytes) {
    if (!bytes || bytes.length === 0) return false;
    let idx = 0;
    if (bytes.length >= 3 &&
        (bytes[0] & 0xff) === 0xef &&
        (bytes[1] & 0xff) === 0xbb &&
        (bytes[2] & 0xff) === 0xbf) {
        idx = 3;
    } else if (bytes.length >= 2 &&
        (((bytes[0] & 0xff) === 0xfe && (bytes[1] & 0xff) === 0xff) ||
         ((bytes[0] & 0xff) === 0xff && (bytes[1] & 0xff) === 0xfe))) {
        idx = 2;
    }
    while (idx < bytes.length) {
        const b = bytes[idx] & 0xff;
        if (b === 0x20 || b === 0x09 || b === 0x0a || b === 0x0d || b === 0x0c || b === 0x00) {
            idx++;
            continue;
        }
        return b === 0x3c;
    }
    return false;
}

/**
 * 확장자-MIME 일관성 검사.
 * 허용 확장자 표에 등록된 확장자는 매핑된 MIME과 일치해야 하며, 표에 없는 확장자는 모두 거부한다.
 */
function isExtConsistentWithMime_(ext, mime) {
    const extMimeMap = {
        ".png": ["image/png"],
        ".jpg": ["image/jpeg", "image/jpg", "image/pjpeg"],
        ".jpeg": ["image/jpeg", "image/jpg", "image/pjpeg"],
        ".jfif": ["image/jpeg", "image/jpg", "image/pjpeg"],
        ".gif": ["image/gif"],
        ".webp": ["image/webp"],
        ".bmp": ["image/bmp", "image/x-ms-bmp"],
        ".ico": ["image/x-icon", "image/vnd.microsoft.icon"],
        ".heic": ["image/heic", "image/heif"],
        ".heif": ["image/heif", "image/heic"],
        ".avif": ["image/avif"],
        ".tif": ["image/tiff"],
        ".tiff": ["image/tiff"],
        ".pdf": ["application/pdf"],
        ".txt": ["text/plain"],
        ".csv": ["text/csv", "text/plain", "application/vnd.ms-excel", "application/csv"],
        ".md": ["text/plain"],
        ".log": ["text/plain"],
        ".doc": ["application/msword"],
        ".docx": ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
        ".xls": ["application/vnd.ms-excel"],
        ".xlsx": ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
        ".ppt": ["application/vnd.ms-powerpoint"],
        ".pptx": ["application/vnd.openxmlformats-officedocument.presentationml.presentation"],
        ".hwp": ["application/x-hwp", "application/haansofthwp", "application/vnd.hancom.hwp"],
        ".hwpx": ["application/vnd.hancom.hwpx", "application/x-hwp", "application/haansofthwp"],
        ".zip": ["application/zip", "application/x-zip-compressed"],
        ".mp3": ["audio/mpeg", "audio/mp3"],
        ".wav": ["audio/wav", "audio/x-wav", "audio/wave"],
        ".ogg": ["audio/ogg"],
        ".oga": ["audio/ogg"],
        ".m4a": ["audio/mp4", "audio/x-m4a", "audio/m4a"],
        ".aac": ["audio/aac"],
        ".flac": ["audio/flac", "audio/x-flac"],
        ".weba": ["audio/webm"],
        ".mp4": ["video/mp4"],
        ".m4v": ["video/mp4"],
        ".webm": ["video/webm"],
        ".mov": ["video/quicktime"],
        ".avi": ["video/x-msvideo", "video/avi"],
        ".mkv": ["video/x-matroska"],
        ".ogv": ["video/ogg"],
        ".wmv": ["video/x-ms-wmv"],
        ".3gp": ["video/3gpp"]
    };
    if (!ext || !Object.prototype.hasOwnProperty.call(extMimeMap, ext)) {
        return false;
    }
    return extMimeMap[ext].indexOf(mime) !== -1;
}

/**
 * 디코드된 파일 바이트의 매직 시그니처와 마크업 위장 여부를 검증한다.
 */
function validateDecodedFileSignature_(bytes, ext, mime) {
    if (!bytes || bytes.length === 0) {
        return { ok: false, message: "첨부 파일 내용이 비어 있습니다." };
    }

    // 어떤 형식이든 text/plain(및 .csv 텍스트) 외에는 앞부분(BOM·공백 제거 후)이 '<'로 시작하는 마크업 거부
    const isPlainTextFile = ext === ".csv" || mime === "text/plain" || mime === "text/csv" || mime === "application/csv";
    if (!isPlainTextFile && startsWithMarkupByte_(bytes)) {
        return { ok: false, message: "마크업(HTML/SVG/XML) 형식의 파일은 올릴 수 없습니다." };
    }

    const isZipSig =
        hasMagicBytes_(bytes, [0x50, 0x4b, 0x03, 0x04], 0) ||
        hasMagicBytes_(bytes, [0x50, 0x4b, 0x05, 0x06], 0) ||
        hasMagicBytes_(bytes, [0x50, 0x4b, 0x07, 0x08], 0);
    const isOleSig = hasMagicBytes_(bytes, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1], 0);
    // HWP 3.x: "HWP Document File"
    const isHwp3Sig = hasMagicBytes_(
        bytes,
        [0x48, 0x57, 0x50, 0x20, 0x44, 0x6f, 0x63, 0x75, 0x6d, 0x65, 0x6e, 0x74, 0x20, 0x46, 0x69, 0x6c, 0x65],
        0
    );

    if (mime === "image/png") {
        if (!hasMagicBytes_(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 0)) {
            return { ok: false, message: "PNG 이미지 시그니처가 올바르지 않습니다." };
        }
    } else if (mime === "image/jpeg" || mime === "image/jpg" || mime === "image/pjpeg") {
        if (!hasMagicBytes_(bytes, [0xff, 0xd8, 0xff], 0)) {
            return { ok: false, message: "JPEG 이미지 시그니처가 올바르지 않습니다." };
        }
    } else if (mime === "image/gif") {
        const isGif87 = hasMagicBytes_(bytes, [0x47, 0x49, 0x46, 0x38, 0x37, 0x61], 0);
        const isGif89 = hasMagicBytes_(bytes, [0x47, 0x49, 0x46, 0x38, 0x39, 0x61], 0);
        if (!isGif87 && !isGif89) {
            return { ok: false, message: "GIF 이미지 시그니처가 올바르지 않습니다." };
        }
    } else if (mime === "image/webp") {
        const isRiff = hasMagicBytes_(bytes, [0x52, 0x49, 0x46, 0x46], 0);
        const isWebp = hasMagicBytes_(bytes, [0x57, 0x45, 0x42, 0x50], 8);
        if (!isRiff || !isWebp) {
            return { ok: false, message: "WebP 이미지 시그니처가 올바르지 않습니다." };
        }
    } else if (mime === "application/pdf") {
        if (!hasMagicBytes_(bytes, [0x25, 0x50, 0x44, 0x46, 0x2d], 0)) {
            return { ok: false, message: "PDF 문서 시그니처가 올바르지 않습니다." };
        }
    } else if (
        ext === ".hwpx" ||
        mime === "application/vnd.hancom.hwpx" ||
        mime === "application/zip" ||
        mime === "application/x-zip-compressed" ||
        mime.indexOf("application/vnd.openxmlformats-officedocument.") === 0
    ) {
        if (!isZipSig) {
            return { ok: false, message: "압축/오피스 문서(ZIP) 시그니처가 올바르지 않습니다." };
        }
    } else if (
        ext === ".hwp" ||
        mime === "application/x-hwp" ||
        mime === "application/haansofthwp" ||
        mime === "application/vnd.hancom.hwp"
    ) {
        if (!isOleSig && !isZipSig && !isHwp3Sig) {
            return { ok: false, message: "한글(HWP) 문서 시그니처가 올바르지 않습니다." };
        }
    } else if (ext !== ".csv" && (mime === "application/msword" || mime.indexOf("application/vnd.ms-") === 0)) {
        if (!isOleSig) {
            return { ok: false, message: "오피스 문서(OLE) 시그니처가 올바르지 않습니다." };
        }
    }

    return { ok: true };
}

/**
 * 업로드 파일 서버 검증:
 * 1) 실행·스크립트 확장자 차단 및 허용 확장자-MIME 일관성 검사
 * 2) data URL MIME과 선언 fileMimeType 일치 검사 + MIME 허용 목록 검사
 * 3) base64 디코드 후 20MB 이하 및 바이트 매직 시그니처/마크업 위장 검사
 */
function validateUploadFile_(fileData, fileName, fileMimeType) {
    const cleanName = String(fileName || "").trim();
    if (!cleanName) {
        return {
            ok: false,
            error: { success: false, code: "INVALID_FILE", message: "첨부 파일 이름이 비어 있습니다." }
        };
    }

    const blockedExts = {
        ".exe": true, ".msi": true, ".bat": true, ".cmd": true, ".com": true, ".scr": true,
        ".pif": true, ".vbs": true, ".vbe": true, ".js": true, ".mjs": true, ".cjs": true,
        ".jse": true, ".jsx": true, ".ts": true, ".tsx": true, ".wsf": true, ".wsh": true,
        ".ps1": true, ".sh": true, ".bash": true, ".zsh": true, ".csh": true, ".ksh": true,
        ".php": true, ".phtml": true, ".asp": true, ".aspx": true, ".jsp": true, ".py": true,
        ".rb": true, ".pl": true, ".cgi": true, ".jar": true, ".war": true, ".class": true,
        ".dll": true, ".so": true, ".dylib": true, ".app": true, ".dmg": true, ".pkg": true,
        ".deb": true, ".rpm": true, ".apk": true, ".ipa": true, ".html": true, ".htm": true,
        ".xhtml": true, ".shtml": true, ".mhtml": true, ".svg": true, ".svgz": true,
        ".xml": true, ".xsl": true, ".xslt": true, ".swf": true, ".hta": true, ".lnk": true,
        ".reg": true, ".inf": true
    };
    let ext = "";
    const dotIdx = cleanName.lastIndexOf(".");
    if (dotIdx > 0 && dotIdx < cleanName.length - 1) {
        ext = cleanName.substring(dotIdx).toLowerCase();
        if (blockedExts[ext]) {
            return {
                ok: false,
                error: { success: false, code: "INVALID_FILE", message: "보안상 허용되지 않는 파일 형식입니다(" + ext + ")." }
            };
        }
    } else {
        return {
            ok: false,
            error: { success: false, code: "INVALID_FILE", message: "확장자(.jpg, .pdf 등)가 있는 파일만 올릴 수 있습니다." }
        };
    }

    const rawData = String(fileData || "");
    let dataUrlMime = "";
    if (/^data:/i.test(rawData)) {
        const dataUrlMatch = rawData.match(/^data:([^;,]*)(?:;[^,]*)?,/i);
        if (!dataUrlMatch) {
            return {
                ok: false,
                error: { success: false, code: "INVALID_FILE", message: "첨부 파일 데이터 형식이 올바르지 않습니다." }
            };
        }
        dataUrlMime = String(dataUrlMatch[1] || "").trim().toLowerCase();
    }
    const declaredMime = String(fileMimeType || "").split(";")[0].trim().toLowerCase();

    // (1) data URL에 MIME이 있으면 선언 fileMimeType과 일치해야 함
    if (dataUrlMime && declaredMime && dataUrlMime !== declaredMime) {
        return {
            ok: false,
            error: { success: false, code: "INVALID_FILE", message: "첨부 파일의 형식 정보가 일치하지 않습니다." }
        };
    }

    if (dataUrlMime && !isAllowedUploadMime_(dataUrlMime)) {
        return {
            ok: false,
            error: { success: false, code: "INVALID_FILE", message: "허용되지 않는 파일 형식입니다." }
        };
    }
    const effectiveMime = declaredMime || dataUrlMime;
    if (!isAllowedUploadMime_(effectiveMime)) {
        return {
            ok: false,
            error: { success: false, code: "INVALID_FILE", message: "허용되지 않는 파일 형식입니다." }
        };
    }

    // (2) 확장자-MIME 일관성 검사 (허용 표에 없는 확장자는 명시적으로 거부)
    if (!isExtConsistentWithMime_(ext, effectiveMime)) {
        return {
            ok: false,
            error: { success: false, code: "INVALID_FILE", message: "파일 확장자와 형식이 일치하지 않거나 허용되지 않는 확장자입니다." }
        };
    }

    const commaIdx = rawData.indexOf(",");
    const base64Str = (commaIdx !== -1 ? rawData.substring(commaIdx + 1) : rawData).replace(/\s+/g, "");
    if (!base64Str) {
        return {
            ok: false,
            error: { success: false, code: "INVALID_FILE", message: "첨부 파일 데이터가 비어 있습니다." }
        };
    }

    // 디코드 전 크기 사전 추정 (대용량 페이로드 메모리 낭비 차단)
    let padding = 0;
    if (base64Str.endsWith("==")) padding = 2;
    else if (base64Str.endsWith("=")) padding = 1;
    const estimatedBytes = Math.floor((base64Str.length * 3) / 4) - padding;
    if (estimatedBytes > MAX_UPLOAD_BYTES) {
        return {
            ok: false,
            error: { success: false, code: "INVALID_FILE", message: "첨부 파일 크기는 20MB 이하만 올릴 수 있습니다." }
        };
    }

    let decodedBytes;
    try {
        decodedBytes = Utilities.base64Decode(base64Str);
    } catch (e) {
        return {
            ok: false,
            error: { success: false, code: "INVALID_FILE", message: "첨부 파일 형식이 올바르지 않습니다." }
        };
    }

    if (!decodedBytes || decodedBytes.length > MAX_UPLOAD_BYTES) {
        return {
            ok: false,
            error: { success: false, code: "INVALID_FILE", message: "첨부 파일 크기는 20MB 이하만 올릴 수 있습니다." }
        };
    }

    // (3) 디코드된 바이트 시그니처 및 마크업('<') 위장 검사
    const sigCheck = validateDecodedFileSignature_(decodedBytes, ext, effectiveMime);
    if (!sigCheck.ok) {
        return {
            ok: false,
            error: { success: false, code: "INVALID_FILE", message: sigCheck.message }
        };
    }

    return {
        ok: true,
        bytes: decodedBytes,
        mime: effectiveMime
    };
}

/**
 * 구글 드라이브에 파일을 업로드하고 ID 및 MimeType 정보를 반환합니다.
 */
function uploadFileToDrive_(fileData, fileName, fileMimeType, boardName, authorName, prevalidated) {
    const mainFolder = getMainFolder_();
    const safeBoardName = boardName ? boardName.replace(/[\\/:*?"<>|]/g, "_") : "미분류_프로젝트";
    const targetFolder = getBoardUploadFolder_(mainFolder, safeBoardName);

    let decodedBytes;
    let mime;
    if (prevalidated && Array.isArray(prevalidated.bytes)) {
        decodedBytes = prevalidated.bytes;
        mime = prevalidated.mime;
    } else {
        const splitData = String(fileData || "").split(',');
        const base64Str = splitData.length > 1 ? splitData[1] : splitData[0];
        decodedBytes = Utilities.base64Decode(base64Str);
        mime = fileMimeType || MimeType.PDF;
    }
    
    // 파일명 규칙 적용: [TIMESTAMP]_[AUTHOR]_[FILENAME]
    const now = new Date();
    const formattedDate = now.getFullYear() +
        String(now.getMonth() + 1).padStart(2, '0') +
        String(now.getDate()).padStart(2, '0') + "_" +
        String(now.getHours()).padStart(2, '0') +
        String(now.getMinutes()).padStart(2, '0') +
        String(now.getSeconds()).padStart(2, '0');
        
    const safeAuthor = authorName ? authorName.replace(/[\\/:*?"<>|]/g, "_") : "익명";
    const cleanFileName = fileName ? fileName.replace(/[\\/:*?"<>|]/g, "_") : "noname";
    const newFileName = formattedDate + "_" + safeAuthor + "_" + cleanFileName;

    const blob = Utilities.newBlob(decodedBytes, mime, newFileName);
    const file = targetFolder.createFile(blob);
    try {
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    } catch (shareErr) {
        try { file.setTrashed(true); } catch (trashErr) {}
        throw shareErr;
    }
    
    return {
        fileId: file.getId(),
        fileMimeType: file.getMimeType()
    };
}

function doGet(e) {
    // [업데이트 점검] 시트 메뉴 '새 버전 확인'이 배포된 웹앱에 버전만 묻는다. 학생 자료는 읽지 않는다.
    if (e && e.parameter && e.parameter.action === "version") {
        return JSONResponse_(buildDeployedVersionInfo_());
    }
    // 접속 시 자동으로 시트 컬럼 및 드라이브 저장 공간 초기화 진행
    // [성능] 드라이브 폴더 확인은 6시간에 한 번만(업로드 때는 항상 다시 확인한다).
    try {
        const pageCache = CacheService.getScriptCache();
        if (pageCache.get("FOLDER_CHECKED_OK") !== "1") {
            getDynamicFolderId_();
            stampSheetIdIfBlank_();
            try { pageCache.put("FOLDER_CHECKED_OK", "1", SESSION_TTL_SEC); } catch (cacheErr) {}
        }
    } catch(err) {
        console.error("스키마 초기화 에러: ", err);
    }
    ensureSchema_();

    if (e.parameter && e.parameter.action === 'getData') {
        return JSONResponse_({
            success: false,
            code: "GONE",
            message: "전체 조회 API는 종료되었습니다. getLobbyData/getBoardData를 사용해 주세요."
        });
    }

    const template = HtmlService.createTemplateFromFile('Index');
    template.isTeacher = (e.parameter && e.parameter.mode === 'teacher') ? true : false;
    
    // e.parameter가 없는 환경에서도 에러가 나지 않도록 안전 장치 추가
    template.requestedBoardId = (e.parameter && e.parameter.boardId) ? e.parameter.boardId : "";
    template.requestedJoinKey = (e.parameter && e.parameter.join) ? String(e.parameter.join).trim() : "";

    // 웹 앱 URL을 동적으로 전달하여 하드코딩된 URL 문제를 해결합니다.
    try {
        template.gasUrl = ScriptApp.getService().getUrl();
    } catch (err) {
        template.gasUrl = "";
    }

    return template.evaluate()
        .setTitle('Moafolio')
        .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
        .addMetaTag('viewport', 'width=device-width, initial-scale=1, interactive-widget=resizes-content');
}

function clearCache_(options) {
    const opts = options || {};
    if (!opts.skipFlush) {
        SpreadsheetApp.flush(); // Force pending sheet edits to write immediately
    }
    const targetBoardId = opts.boardId ? String(opts.boardId).trim() : "";
    if (targetBoardId) {
        // [v1.6.1] 프로젝트별 캐시 세대만 올려 다른 프로젝트와 로비 캐시를 유지한다.
        bumpBoardDataGen_(targetBoardId);
        if (opts.lobbyCounts === true) {
            try { invalidateLobbyCountsCache_(); } catch (err) { console.error("로비 집계 캐시 무효화 실패: ", err); }
        }
        return;
    }
    try {
        const cache = CacheService.getScriptCache();
        // [2026-11-27] 세대 표식을 바꿔 모든 LOBBY_<gen>, BOARD_<gen>_<boardGen>_<boardId> 캐시를 즉시 무효화한다.
        cache.put(CACHE_GEN_KEY, Utilities.getUuid(), SESSION_TTL_SEC);
    } catch (err) {
        console.error("캐시 세대 무효화 실패: ", err);
    }
    try {
        invalidateLobbyCountsCache_();
    } catch (err) {
        console.error("로비 집계 캐시 무효화 실패: ", err);
    }
}

/**
 * [2026-11-27] 커밋 이후 또는 롤백 경로의 캐시·버전 무효화를 최선 노력으로 실행한다.
 * 개별 무효화 호출이 실패해도 로그만 남기고 나머지 무효화·롤백·응답이 중단되지 않게 한다.
 */
function runBestEffortCacheSteps_(label, steps) {
    if (!Array.isArray(steps)) return;
    for (let i = 0; i < steps.length; i++) {
        try {
            steps[i]();
        } catch (err) {
            console.error((label || "캐시·버전 무효화") + " 실패 (최선 노력): ", err);
        }
    }
}

/**
 * [2026-11-27] M3 사전 정리: 단일 요청 라우터 액션 표.
 * doPost와 processClientRequest가 공통으로 이 표만 참조한다.
 */
const ACTION_HANDLERS_ = {
    addTopic: handleAddTopic_,
    // [v1.7.9] 주제 여러 개 한 번에 만들기(교사 전용)
    addTopics: handleAddTopics_,
    deleteTopic: handleDeleteTopic_,
    editTopic: handleEditTopic_,
    addComment: handleAddComment_,
    addPost: handleAddPost_,
    movePost: handleMovePost_,
    deletePost: handleDeletePost_,
    editPost: handleEditPost_,
    reorderTopics: handleReorderTopics_,
    deleteComment: handleDeleteComment_,
    editComment: handleEditComment_,
    addBoard: handleAddBoard_,
    editBoard: handleEditBoard_,
    // [v1.20.6] 프로젝트 설정 창의 [저장]: 이름·암호·배경(editBoard)과 운영 정책·처음 보기(updateBoardPolicy)를 요청 한 번에
    saveBoardSettings: handleSaveBoardSettings_,
    deleteBoard: handleDeleteBoard_,
    touchBoard: handleTouchBoard_,
    shortenUrl: handleShortenUrl_,
    verifyAdmin: handleVerifyAdmin_,
    updateSettings: handleUpdateSettings_,
    toggleBoardVisibility: handleToggleBoardVisibility_,
    updateBoardPassword: handleUpdateBoardPassword_,
    getLobbyData: handleGetLobbyData_,
    getBoardData: handleGetBoardData_,
    verifyBoardPassword: handleVerifyBoardPassword_,
    verifyJoinKey: handleVerifyJoinKey_,
    getJoinLink: handleGetJoinLink_,
    rotateJoinKey: handleRotateJoinKey_,
    startSession: handleStartSession_,
    logout: handleLogout_,
    resetStudentPassword: handleResetStudentPassword_,
    studentRegister: handleStudentRegister_,
    studentLogin: handleStudentLogin_,
    updateBoardPermissions: handleUpdateBoardPermissions_,
    getBoardPermissions: handleGetBoardPermissions_,
    getAppSettings: handleGetAppSettings_,
    verifyViewPassword: handleVerifyViewPassword_,
    // [2026-11-27] M3 휴지통 및 가벼운 동기화
    listTrash: handleListTrash_,
    restoreTrash: handleRestoreTrash_,
    restoreTrashBatch: handleRestoreTrashBatch_,
    purgeTrash: handlePurgeTrash_,
    emptyTrash: handleEmptyTrash_,
    checkVersion: handleCheckVersion_,
    // [2026-12-13] 새 버전 알림(교사 전용)
    checkAppUpdate: handleCheckAppUpdate_,
    // [2026-11-27] M4 반응·고정·카드색·승인·주제숨김·보드정책
    updateBoardPolicy: handleUpdateBoardPolicy_,
    toggleReaction: handleToggleReaction_,
    toggleCommentReaction: handleToggleCommentReaction_,
    pinPost: handlePinPost_,
    setPostColor: handleSetPostColor_,
    approvePost: handleApprovePost_,
    // [v1.13.0] 표 보기에서 고른 글 여러 개 한 번에(교사 전용)
    bulkPostAction: handleBulkPostAction_,
    setTopicHidden: handleSetTopicHidden_,
    // [2026-11-27] M5 링크 미리보기
    getLinkPreview: handleGetLinkPreview_,
    // [2026-11-27] M6 수업 운영 편의 (학생 일괄 등록·학생 목록·보드 복제·포트폴리오 PDF·보드 CSV)
    bulkRegisterStudents: handleBulkRegisterStudents_,
    listStudents: handleListStudents_,
    getExportsFolderUrl: handleGetExportsFolderUrl_,
    // [v1.23.0] 학생 관리: 이름 바꾸기, 명단에서 빼기·다시 넣기
    renameStudent: handleRenameStudent_,
    setStudentsActive: handleSetStudentsActive_,
    cloneBoard: handleCloneBoard_,
    exportStudentPortfolio: handleExportStudentPortfolio_,
    exportBoardCsv: handleExportBoardCsv_,
    // [2026-11-29] D-B9 보드 대표 이미지(교사 전용)
    listBoardCoverPhotos: handleListBoardCoverPhotos_,
    uploadBoardCover: handleUploadBoardCover_
};

/**
 * [2026-11-30 보안 점검] 쓰기 요청의 글자 수 상한(코드 포인트 기준).
 * 시트 셀 한도(5만 자)에 기대지 않고 서버에서 먼저 거부한다.
 * 값이 없거나(undefined/null) 숫자면 기존 처리에 맡기고, 그 밖의 타입(객체·배열)은 거부한다.
 */
const TEXT_LIMITS_BY_ACTION_ = {
    addPost: { name: ["작품 제목", 100], content: ["작품 내용", 10000], authorName: ["작성자 이름", 30] },
    editPost: { name: ["작품 제목", 100], content: ["작품 내용", 10000] },
    addComment: { commentContent: ["댓글", 2000], commenterName: ["이름", 30] },
    editComment: { newContent: ["댓글", 2000] },
    addTopic: { topicName: ["주제 이름", 50] },
    editTopic: { newTopicName: ["주제 이름", 50] },
    addBoard: { password: ["입장 암호", 100] },
    editBoard: { newBoardPassword: ["입장 암호", 100], password: ["입장 암호", 100] }
};

function validateTextLimits_(actionKey, data) {
    const rules = TEXT_LIMITS_BY_ACTION_[actionKey];
    if (!rules || !data) return null;
    for (const field in rules) {
        if (!Object.prototype.hasOwnProperty.call(rules, field)) continue;
        const value = data[field];
        if (value === undefined || value === null || typeof value === "number" || typeof value === "boolean") continue;
        const label = rules[field][0];
        const max = rules[field][1];
        if (typeof value !== "string") {
            return { success: false, code: "INVALID_INPUT", message: label + " 형식이 올바르지 않습니다." };
        }
        if (Array.from(value).length > max) {
            return { success: false, code: "INVALID_INPUT", message: label + "은(는) " + max + "자 이하로 입력해 주세요." };
        }
    }
    return null;
}

function dispatchAction_(requestData) {
    const action = requestData && requestData.action;
    if (!action) {
        return JSONResponse_({ success: false, message: "action 파라미터가 누락되었습니다." });
    }
    const actionKey = String(action);
    if (!Object.prototype.hasOwnProperty.call(ACTION_HANDLERS_, actionKey)) {
        return JSONResponse_({ success: false, message: "알 수 없는 요청입니다: " + actionKey });
    }
    const limitError = validateTextLimits_(actionKey, requestData);
    if (limitError) {
        return JSONResponse_(limitError);
    }
    return ACTION_HANDLERS_[actionKey](requestData);
}

function doPost(e) {
    try {
        if (!e || !e.postData || !e.postData.contents) {
            return JSONResponse_({ success: false, message: "요청 본문(body)이 비어 있습니다." });
        }
        
        let requestData;
        try {
            requestData = JSON.parse(e.postData.contents);
        } catch (parseError) {
            return JSONResponse_({ success: false, message: "올바르지 않은 JSON 형식입니다: " + parseError.toString() });
        }

        // [v1.9.7] google.script.run과 같은 길(processClientRequest)로 처리해 단계별 시간(_t)도 함께 돌려준다(부하 시험용, 숫자만).
        return JSONResponse_(processClientRequest(requestData));
    } catch (error) {
        console.error("doPost 실행 중 에러 발생: ", error);
        return JSONResponse_(formatServerError_(error));
    }
}

/**
 * google.script.run을 통해 클라이언트 요청을 네이티브로 처리하여 CORS를 우회합니다.
 */
// [성능 실측] 한 요청 안의 단계별 소요 시간(ms). processClientRequest가 시작할 때 비우고 _t.steps로 내보낸다.
// 숫자만 담는다. 이름이 같은 단계는 더한다.
let PERF_LAPS_ = null;
let PERF_LAP_AT_ = 0;

function perfLap_(name) {
    if (!PERF_LAPS_) return;
    const now = Date.now();
    PERF_LAPS_[name] = (PERF_LAPS_[name] || 0) + (now - PERF_LAP_AT_);
    PERF_LAP_AT_ = now;
}

// [성능 실측] 시간이 아닌 숫자(크기 KB, 캐시 적중 1/0 등)를 단계 표에 함께 남긴다. 숫자만 담는다.
function perfNote_(name, value) {
    if (!PERF_LAPS_) return;
    const n = Number(value);
    if (isFinite(n)) PERF_LAPS_[name] = Math.round(n);
}

function processClientRequest(requestData) {
    try {
        const startedAt = Date.now();
        const action = requestData && requestData.action;
        if (!action) {
            return { success: false, message: "action 파라미터가 누락되었습니다." };
        }
        
        // checkVersion은 시트 및 PropertiesService에 접근하지 않으므로 ensureSchema_를 건너뛴다.
        if (action !== "checkVersion") {
            ensureSchema_();
        }
        const schemaDoneAt = Date.now();
        PERF_LAPS_ = {};
        PERF_LAP_AT_ = schemaDoneAt;

        const response = dispatchAction_(requestData);

        // JSONResponse_(ContentService.createTextOutput)를 언패킹하여 일반 객체로 변환
        let result = response;
        if (response && typeof response.getContent === "function") {
            result = JSON.parse(response.getContent());
        }
        // [성능 실측] 서버 처리 시간(ms). 화면에서 잰 왕복 시간과 비교해 서버 몫과 통신 몫을 나눠 본다.
        // 시간 값만 담고 다른 정보는 담지 않는다.
        const finishedAt = Date.now();
        const timing = { schema: schemaDoneAt - startedAt, action: finishedAt - schemaDoneAt, total: finishedAt - startedAt };
        if (PERF_LAPS_ && Object.keys(PERF_LAPS_).length > 0) timing.steps = PERF_LAPS_;
        PERF_LAPS_ = null;
        if (result && typeof result === "object" && !Array.isArray(result)) {
            result._t = timing;
        }
        console.log("[perf] " + String(action) + " total=" + timing.total + "ms schema=" + timing.schema + "ms action=" + timing.action + "ms");
        return result;
    } catch (error) {
        console.error("processClientRequest 실행 중 에러 발생: ", error);
        return formatServerError_(error);
    }
}

/**
 * [v1.20.6] 프로젝트 설정 저장을 요청 한 번으로. 기존 두 처리(editBoard → updateBoardPolicy)를 같은 순서로 차례로 부른다.
 * 각 처리의 권한·검사·잠금은 그대로다. 앞 단계가 실패하면 뒤 단계는 하지 않고, 어느 단계에서 멈췄는지(stage)와
 * 앞 단계 저장 여부(editSaved)를 돌려준다(화면이 알맞은 안내와 되돌리기를 하도록).
 */
function handleSaveBoardSettings_(data) {
    const auth = requireAdmin_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }
    const boardId = String((data && data.boardId) || "").trim();
    if (!boardId) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }
    const unpack = function (res) {
        return (res && typeof res.getContent === "function") ? JSON.parse(res.getContent()) : res;
    };
    const editPart = (data.edit && typeof data.edit === "object" && !Array.isArray(data.edit)) ? data.edit : null;
    const policyPart = (data.policy && typeof data.policy === "object" && !Array.isArray(data.policy)) ? data.policy : null;
    if (!editPart && !policyPart) {
        return JSONResponse_({ success: false, code: "BAD_REQUEST", message: "저장할 내용이 없습니다." });
    }
    let editRes = null;
    if (editPart) {
        const editData = Object.assign({}, editPart, { action: "editBoard", session: data.session, boardId: boardId });
        const limitError = validateTextLimits_("editBoard", editData);
        if (limitError) {
            return JSONResponse_(Object.assign({}, limitError, { stage: "edit", editSaved: false }));
        }
        editRes = unpack(handleEditBoard_(editData));
        perfLap_("editBoard");
        if (!editRes || !editRes.success) {
            return JSONResponse_(Object.assign({}, editRes || { success: false, message: "설정을 저장하지 못했습니다." }, { success: false, stage: "edit", editSaved: false }));
        }
    }
    let policyRes = null;
    if (policyPart) {
        const policyData = Object.assign({}, policyPart, { action: "updateBoardPolicy", session: data.session, boardId: boardId });
        policyRes = unpack(handleUpdateBoardPolicy_(policyData));
        perfLap_("updateBoardPolicy");
        if (!policyRes || !policyRes.success) {
            return JSONResponse_({
                success: false,
                stage: "policy",
                editSaved: Boolean(editRes),
                edit: editRes,
                code: policyRes && policyRes.code,
                message: (policyRes && policyRes.message) || "운영 정책을 저장하지 못했습니다."
            });
        }
    }
    return JSONResponse_({ success: true, edit: editRes, policy: policyRes });
}

// 프로젝트(보드) 이름 및 암호 수정 & 구글 드라이브 폴더 이름 함께 변경
function handleEditBoard_(data) {
    const auth = requireAdmin_(data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const targetBoardId = String(data.boardId || "").trim();
    let validatedTheme = null;
    if (data && data.theme !== undefined) {
        const themeCheck = validateBoardThemeInput_(data.theme);
        if (!themeCheck.ok) {
            return JSONResponse_({ success: false, code: themeCheck.code, message: themeCheck.message });
        }
        validatedTheme = themeCheck.value;
    }
    let notFound = false;
    let coverError = null;
    let passwordChanged = false;
    let finalPassword = "";
    let finalTheme = "clean";
    let finalCover = null;
    let updatedRowObj = null;

    // 1단계: 시트 갱신만 스크립트 잠금 안에서 수행 (syncSecretGeneration_과의 중첩 잠금 제거)
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(WRITE_LOCK_WAIT_MS)) {
        return JSONResponse_({ success: false, code: "LOCK_BUSY", message: "서버가 혼잡합니다. 잠시 후 다시 시도해 주세요." });
    }
    try {
        const sheet = getSheet_("Boards");
        const rowIndex = findActiveRowIndex_(sheet, "Board_ID", targetBoardId);
        if (rowIndex === -1) {
            notFound = true;
        } else {
            const values = sheet.getDataRange().getValues();
            const headers = values[0];
            const nameIndex = headers.indexOf("Board_Name") + 1;
            const passwordIndex = headers.indexOf("Board_Password") + 1;

            const currentRowObj = {};
            for (let c = 0; c < headers.length; c++) currentRowObj[headers[c]] = values[rowIndex - 1][c];

            let validatedCover = null;
            if (data && data.cover !== undefined) {
                const coverCheck = validateBoardCoverInput_(targetBoardId, data.cover, currentRowObj);
                if (!coverCheck.ok) {
                    coverError = coverCheck;
                } else {
                    validatedCover = coverCheck;
                }
            }

            if (!coverError) {
                const newName = data.newBoardName || data.boardName;
                const rawPwInput = data.password !== undefined ? data.password : data.newBoardPassword;
                const trimmedPwInput = (rawPwInput !== undefined && rawPwInput !== null) ? String(rawPwInput).trim() : "";
                const clearPassword = data.clearPassword === true;
                const currentPassword = passwordIndex > 0 ? normalizeSheetText_(values[rowIndex - 1][passwordIndex - 1]) : "";
                finalPassword = currentPassword;

                let oldName = String(values[rowIndex - 1][nameIndex - 1]).replace(/^'/, '').trim();

                let safeOldName = oldName ? oldName.replace(/[\\/:*?"<>|]/g, "_") : "미분류_프로젝트";
                let safeNewName = newName ? newName.replace(/[\\/:*?"<>|]/g, "_") : "미분류_프로젝트";

                try {
                    const mainFolder = getMainFolder_();
                    // 이름이 바뀌면 기억해 둔 폴더 ID가 엉뚱한 이름에 묶이지 않도록 두 이름 모두 잊는다.
                    forgetBoardUploadFolder_(mainFolder.getId(), safeOldName);
                    forgetBoardUploadFolder_(mainFolder.getId(), safeNewName);
                    const folderIterator = mainFolder.getFoldersByName(safeOldName);
                    if (folderIterator.hasNext()) {
                        const targetFolder = folderIterator.next();
                        targetFolder.setName(safeNewName);
                    }
                } catch (e) {
                    console.error("폴더 이름 변경 실패: ", e);
                }

                sheet.getRange(rowIndex, nameIndex).setValue("'" + newName);

                if (passwordIndex > 0) {
                    if (clearPassword) {
                        sheet.getRange(rowIndex, passwordIndex).setValue("");
                        if (currentPassword !== "") passwordChanged = true;
                        finalPassword = "";
                    } else if (trimmedPwInput !== "") {
                        sheet.getRange(rowIndex, passwordIndex).setValue("'" + trimmedPwInput);
                        if (currentPassword !== trimmedPwInput) passwordChanged = true;
                        finalPassword = trimmedPwInput;
                    }
                }
                const updatedHeaders = ensureColumns_(sheet, BOARD_THEME_COLUMNS.concat(BOARD_COVER_COLUMNS));
                const themeColIdx = updatedHeaders.indexOf("Board_Theme");
                if (validatedTheme !== null && themeColIdx !== -1) {
                    sheet.getRange(rowIndex, themeColIdx + 1).setValue(validatedTheme);
                    finalTheme = validatedTheme;
                } else if (themeColIdx !== -1) {
                    finalTheme = normalizeBoardTheme_(sheet.getRange(rowIndex, themeColIdx + 1).getValue());
                }
                const coverColIdx = updatedHeaders.indexOf("Board_Cover");
                if (validatedCover !== null && coverColIdx !== -1) {
                    sheet.getRange(rowIndex, coverColIdx + 1).setValue(validatedCover.sheetValue);
                    currentRowObj.Board_Cover = validatedCover.sheetValue;
                }
                updatedRowObj = currentRowObj;
                SpreadsheetApp.flush();
                runBestEffortCacheSteps_("editBoard 커밋 후 캐시·버전 무효화", [
                    function () { invalidateBoardsMetaCache_(); },
                    function () { clearCache_(); },
                    function () { bumpLobbyVersion_(); },
                    function () { bumpBoardVersion_(targetBoardId); }
                ]);
            }
        }
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }

    if (notFound) {
        return JSONResponse_({ success: false, message: "프로젝트를 찾을 수 없습니다." });
    }
    if (coverError) {
        return JSONResponse_({ success: false, code: coverError.code, message: coverError.message });
    }

    // [성능] 로비 글 수·대표 이미지 재계산은 잠금을 푼 뒤에 수행해 다른 쓰기 대기를 줄인다.
    if (updatedRowObj) {
        // 저장은 이미 끝났으므로 다시 세기가 실패해도 성공 응답을 유지한다(대표 이미지는 글 수 없이 계산).
        let freshCounts = {};
        try { freshCounts = readLobbyBoardCounts_() || {}; } catch (e) { console.warn("editBoard 로비 집계 실패: " + e); }
        finalCover = resolveBoardCoverForLobby_(updatedRowObj, freshCounts[targetBoardId]);
    }

    // 2단계: 잠금 해제 후 보드 암호 세대 갱신 (중첩 잠금 방지)
    if (passwordChanged) {
        syncSecretGeneration_("BOARD_" + targetBoardId, finalPassword);
        invalidateBoardGenCache_(targetBoardId);
    }
    return JSONResponse_({
        success: true,
        hasPassword: finalPassword !== "",
        theme: finalTheme,
        coverSetting: finalCover ? finalCover.setting : "auto",
        coverSource: finalCover ? finalCover.source : "auto",
        coverFileId: finalCover ? finalCover.fileId : null,
        coverThumbUrl: finalCover ? finalCover.thumbUrl : null,
        autoCoverFileId: finalCover ? finalCover.autoFileId : null,
        autoCoverThumbUrl: (finalCover && finalCover.autoFileId) ? buildDriveCoverThumbUrl_(finalCover.autoFileId, 640) : null,
        message: "프로젝트 정보가 수정되었습니다."
    });
}

function handleAddPost_(data) {
    perfLap_("before");
    const writeAuth = resolveWriteSession_(data.session);
    if (!writeAuth.ok) {
        return JSONResponse_(writeAuth.error);
    }

    const accessCheck = checkBoardAccessForWrite_(writeAuth, data.boardId);
    if (!accessCheck.ok) {
        return JSONResponse_(accessCheck.error);
    }

    const verifiedBoardId = String(accessCheck.board.Board_ID).trim();
    const verifiedBoardName = normalizeSheetText_(accessCheck.board.Board_Name);

    // 작성자 ID는 세션에서만 결정(요청의 authorId 무시). 학생 표시 이름은 identity.userName으로 덮어쓴다.
    const authorInfo = resolveAuthorFromSession_(writeAuth);
    const authorId = authorInfo.authorId;
    const clientRequestId = normalizeClientRequestId_(data && data.requestId);
    // [v1.6.2] 이미 완료된 같은 요청의 중복 재전송은 현재 쓰기 정책(동결·참여 링크·승인 등) 검사 전에 먼저 확인한다.
    // 돌려주는 값은 캐시에 저장된 과거 결과(postId 등)뿐이며 새로운 쓰기 권한을 부여하는 것이 아니다.
    if (clientRequestId) {
        const preDedupe = checkRequestDedupe_(verifiedBoardId, "addPost", clientRequestId, authorId);
        if (preDedupe.hit) {
            return JSONResponse_(preDedupe.conflict ? preDedupe.error : preDedupe.response);
        }
    }

    const policyCheck = checkWritePolicy_(writeAuth.session, verifiedBoardId, "addPost", accessCheck.board);
    if (!policyCheck.ok) {
        return JSONResponse_(policyCheck.error);
    }

    const cleanTopic = normalizeSheetText_(data.topic);
    // [v1.20.3] 주제 변경 표시를 확인 전에 기억해 둔다. 줄 안에서 이 표시가 그대로면 주제는 그사이 바뀌지 않았다.
    const topicsEpochBefore = readTopicsEpoch_();
    if (!isAllowedTopicForBoardFast_(verifiedBoardId, cleanTopic, writeAuth.isAdmin)) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "해당 프로젝트에 존재하지 않는 주제입니다." });
    }

    const authorName = authorInfo.kind === "student"
        ? authorInfo.userName
        : String(data.authorName || "시스템").trim();
    if (authorInfo.kind === "guest" && isReservedGuestName_(authorName)) {
        return JSONResponse_(reservedGuestNameError_());
    }

    // [2026-11-27] M5 링크 검증·미리보기 생성 (프론트가 보낸 미리보기 값은 무시, 외부 호출은 잠금 밖 수행)
    let savedLink = null;
    if (data.link !== undefined && data.link !== null) {
        const linkValidation = normalizeAndValidateLinkUrl_(data.link, { allowEmpty: true });
        if (!linkValidation.ok) {
            return JSONResponse_(linkValidation.error);
        }
        if (linkValidation.url) {
            perfLap_("prepare");
            savedLink = resolveLinkDataForSave_(linkValidation, authorId);
            perfLap_("linkPreview");
        }
    }

    let validatedFile = null;
    if (data.fileData || data.fileName) {
        perfLap_("prepare");
        validatedFile = validateUploadFile_(data.fileData, data.fileName, data.fileMimeType);
        perfLap_("fileValidate");
        if (!validatedFile.ok) {
            return JSONResponse_(validatedFile.error);
        }
    }

    // 첨부 파일 업로드는 스크립트 잠금 밖에서 먼저 수행한다.
    let fileId = "";
    let fileMimeType = "";

    perfLap_("checks");
    if (validatedFile) {
        try {
            // 클라이언트 data.boardName 대신 검증된 보드 행의 실제 Board_Name으로 드라이브 폴더 결정
            const uploadResult = uploadFileToDrive_(
                data.fileData,
                data.fileName,
                validatedFile.mime,
                verifiedBoardName,
                authorName,
                validatedFile
            );
            fileId = uploadResult.fileId;
            fileMimeType = uploadResult.fileMimeType;
            perfLap_("upload");
        } catch (e) {
            // [2026-09-14] 업로드 실패를 더 이상 삼키지 않는다.
            console.error("파일 업로드 실패: ", e);
            return JSONResponse_({
                success: false,
                errorType: "UPLOAD_FAILED",
                message: "첨부 파일을 올리지 못했습니다. 글은 저장되지 않았으니 다시 시도해 주세요.",
                draft: {
                    topic: String(data.topic || ""),
                    name: String(data.name || ""),
                    content: String(data.content || "")
                }
            });
        }
    }

    // [v1.14.0] 시트 열기(첫 호출 비용)는 줄에 서기 전에 해 둔다. 값은 잠금 안에서 새로 읽는다.
    const prewarmedBoards = getSheet_("Boards");
    const prewarmedPosts = contentSheet_("Posts", verifiedBoardId);
    const apiSsId = sheetsApiAvailable_() ? getSpreadsheet_().getId() : "";
    perfLap_("openSheets");

    // 잠금 안에서 보드·주제 활성 재확인 -> Sort_Order 계산 -> 행 추가 (실패 시 업로드 파일 휴지통 이동)
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(WRITE_LOCK_WAIT_MS)) {
        trashDriveFileSafe_(fileId);
        return JSONResponse_({ success: false, code: "LOCK_BUSY", message: "서버가 혼잡합니다. 잠시 후 다시 시도해 주세요." });
    }
    perfLap_("lockWait");

    let postId = "";
    let finalApproval = "Approved";
    let lockErrorResponse = null;
    let committed = false;
    let dedupeResponse = null;
    let dedupeToSave = null;
    try {
        const bSheet = prewarmedBoards || getSheet_("Boards");
        const apiVals = apiSsId ? sheetsApiBatchGet_(apiSsId, ["Boards", contentRange_("Posts", verifiedBoardId, "1:1"), contentRange_("Posts", verifiedBoardId, "A:A")]) : null;
        const liveBoardEntry = apiVals ? rowsToActiveRowObject_(apiVals[0], "Board_ID", verifiedBoardId) : findActiveRowObject_(bSheet, "Board_ID", verifiedBoardId);
        const apiPostsHdr = apiVals ? trimHeaderRow_((apiVals[1] || [])[0]) : null;
        const apiPostsLastRow = apiVals ? lastRowFromColumnValues_(apiVals[2]) : 0;
        if (!liveBoardEntry) {
            trashDriveFileSafe_(fileId);
            lockErrorResponse = JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        } else {
            // 잠금 안에서 최신 보드 행으로 쓰기 정책(전역/보드 동결·권한·가입모드) 및 Require_Approval 재확인
            perfLap_("boardRecheck");
            const liveBoardObj = liveBoardEntry.obj;
            const latestPolicyCheck = checkWritePolicy_(
                writeAuth.session,
                verifiedBoardId,
                "addPost",
                liveBoardObj,
                { insideLock: true }
            );
            if (!latestPolicyCheck.ok) {
                trashDriveFileSafe_(fileId);
                lockErrorResponse = JSONResponse_(latestPolicyCheck.error);
            } else {
                perfLap_("policy");
                const dedupeCheck = clientRequestId ? checkRequestDedupe_(verifiedBoardId, "addPost", clientRequestId, authorId) : { hit: false };
                perfLap_("dedupeCheck");
                if (dedupeCheck.hit) {
                    trashDriveFileSafe_(fileId);
                    dedupeResponse = JSONResponse_(dedupeCheck.conflict ? dedupeCheck.error : dedupeCheck.response);
                } else {
                const requireApprovalNow = extractBoardPolicy_(liveBoardObj).requireApproval;
                finalApproval = (!writeAuth.isAdmin && requireApprovalNow) ? "Pending" : "Approved";

                const sheet = prewarmedPosts || contentSheet_("Posts", verifiedBoardId);
                // [v1.10.0] 잠금 안에서 Posts 전체를 읽지 않는다.
                // [v1.20.3] 줄을 기다리는 사이 교사가 주제를 지우거나 바꿨으면(주제 변경 표시가 달라짐) 그때만 주제를 다시 확인한다.
                const topicsChanged = !topicsEpochBefore || readTopicsEpoch_() !== topicsEpochBefore;
                const topicOk = !topicsChanged || isAllowedTopicForBoardFast_(verifiedBoardId, cleanTopic, writeAuth.isAdmin);
                perfLap_("topicCheck");
                if (!topicOk) {
                    trashDriveFileSafe_(fileId);
                    lockErrorResponse = JSONResponse_({ success: false, code: "NOT_FOUND", message: "해당 프로젝트에 존재하지 않는 주제입니다." });
                } else {
                    // [2026-09-14] 새 글은 같은 보드의 맨 뒤에 배치한다. [v1.10.0] 최댓값 계산 대신 시각 기준.
                    const nextSortOrder = nextPostSortOrderLocked_();

                    postId = Utilities.getUuid();
                    const timestamp = new Date().toISOString();
                    // [v1.5.4] 열 매핑 직전에 실제 머리글을 한 번 읽어(앞서 읽은 hdr는 쓰지 않음) 세 번의 열 확인에 함께 쓴다.
                    // 교사가 시트에서 열을 옮겨도 값이 엉뚱한 열에 들어가지 않게 한다. [v1.14.0] 시트 호출 한 번으로.
                    perfLap_("sortOrder");
                    const liveHdr = (apiPostsHdr && apiPostsHdr.length) ? apiPostsHdr : readHeaderRow_(sheet);
                    perfLap_("headers");
                    let headers = ensureSoftDeleteColumns_(sheet, liveHdr);
                    headers = ensureColumns_(sheet, POST_M4_COLUMNS, headers);
                    headers = ensureColumns_(sheet, POST_M5_COLUMNS, headers);

                    const rowDataObj = {
                        "Board_ID": verifiedBoardId,
                        "Post_ID": postId,
                        "Topic": cleanTopic !== "" ? "'" + cleanTopic : "",
                        "Name": "'" + data.name,
                        "Content": "'" + data.content,
                        "File_ID": fileId,
                        "File_MimeType": fileMimeType,
                        "Timestamp": timestamp,
                        "Author_ID": authorId || "system",
                        "Author_Name": "'" + authorName,
                        "Sort_Order": nextSortOrder,
                        "Status": "Active",
                        "Deleted_At": "",
                        "Deleted_By": "",
                        "Delete_Op_ID": "",
                        "Deleted_Root": "",
                        "Is_Pinned": "FALSE",
                        "Pinned_At": "",
                        "Card_Color": "",
                        "Approval": finalApproval,
                        "Link_URL": savedLink ? ("'" + savedLink.url) : "",
                        "Link_Title": savedLink && savedLink.title ? ("'" + savedLink.title) : "",
                        "Link_Description": savedLink && savedLink.description ? ("'" + savedLink.description) : "",
                        "Link_Image": savedLink && savedLink.image ? ("'" + savedLink.image) : "",
                        "Link_Site": savedLink && savedLink.site ? ("'" + savedLink.site) : "",
                        "Link_Kind": savedLink && savedLink.kind ? savedLink.kind : "",
                        "Replaced_File_IDs": ""
                    };

                    const newRow = headers.map(h => rowDataObj[h] !== undefined ? rowDataObj[h] : "");
                    // [v1.14.1] 열을 새로 만들었으면(머리글이 바뀜) 원래 방식으로 쓴다.
                    const headersUnchanged = apiPostsHdr && headers.length === liveHdr.length;
                    if (apiSsId && headersUnchanged && sheetsApiAppendRow_(apiSsId, contentSheetName_("Posts", verifiedBoardId), newRow, apiPostsLastRow)) {
                        perfLap_("appendRow");
                    } else {
                        sheet.appendRow(newRow);
                        perfLap_("appendRow");
                        SpreadsheetApp.flush();
                    }
                    committed = true;
                    perfLap_("flush");
                    // [v1.20.2] 같은 요청 기록은 줄에서 나온 뒤에 남긴다(아래). 다시 보내기는 응답이 끊긴 뒤 몇 초 뒤에 오므로 틈이 없다.
                    if (clientRequestId) {
                        dedupeToSave = {
                            success: true,
                            postId: postId,
                            fileId: fileId,
                            fileMimeType: fileMimeType,
                            approval: finalApproval,
                            link: savedLink,
                            message: "게시글이 등록되었습니다."
                        };
                    }
                }
                }
            }
        }
    } catch (err) {
        if (!committed) {
            trashDriveFileSafe_(fileId);
            throw err;
        }
        console.error("addPost 커밋 후 부가 작업 실패 (응답 성공 유지): ", err);
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }
    if (dedupeToSave) {
        try { saveRequestDedupe_(verifiedBoardId, "addPost", clientRequestId, authorId, dedupeToSave); } catch (e) { console.error("addPost 같은 요청 기록 실패: ", e); }
        perfLap_("dedupeSave");
    }

    if (dedupeResponse) {
        return dedupeResponse;
    }
    if (lockErrorResponse) {
        return lockErrorResponse;
    }
    // [v1.10.0] 캐시 무효화·버전 올리기는 잠금을 푼 뒤에 한다(다른 학생의 대기 시간을 줄임).
    if (committed) {
        try {
            invalidateContentWriteCaches_(verifiedBoardId, { postsMeta: true, pendingUnchanged: finalApproval !== "Pending" });
        } catch (err) {
            console.error("addPost 캐시 무효화 실패 (응답 성공 유지): ", err);
        }
    }
    perfLap_("after");

    return JSONResponse_({
        success: true,
        postId: postId,
        fileId: fileId,
        fileMimeType: fileMimeType,
        approval: finalApproval,
        link: savedLink,
        message: "게시글이 등록되었습니다."
    });
}

function handleAddTopic_(data) {
    const auth = requireAdmin_(data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const targetBoardId = String((data && data.boardId) || "").trim();
    const cleanTopicName = normalizeSheetText_(data && data.topicName);
    if (!targetBoardId || !cleanTopicName) {
        return JSONResponse_({ success: false, message: "프로젝트와 주제 이름을 입력해 주세요." });
    }

    const lockRes = withScriptLock_(function () {
        const bSheet = getSheet_("Boards");
        if (findActiveRowIndex_(bSheet, "Board_ID", targetBoardId) === -1) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }

        const sheet = getSheet_("Topics");
        const headers = ensureSoftDeleteColumns_(sheet);
        const values = sheet.getDataRange().getValues();
        const bIdx = headers.indexOf("Board_ID");
        const tIdx = headers.indexOf("Topic_Name");
        const sIdx = headers.indexOf("Status");

        for (let i = 1; i < values.length; i++) {
            if (sIdx !== -1 && isRowDeleted_(values[i][sIdx])) continue;
            if (String(values[i][bIdx]).trim() === targetBoardId &&
                normalizeSheetText_(values[i][tIdx]) === cleanTopicName) {
                return JSONResponse_({ success: false, code: "CONFLICT", message: "이미 같은 이름의 주제가 존재합니다." });
            }
        }

        const rowDataObj = {
            "Board_ID": targetBoardId,
            "Topic_Name": "'" + cleanTopicName,
            "Timestamp": new Date().toISOString(),
            "Status": "Active",
            "Deleted_At": "",
            "Deleted_By": "",
            "Delete_Op_ID": "",
            "Deleted_Root": ""
        };

        const newRow = headers.map(h => rowDataObj[h] !== undefined ? rowDataObj[h] : "");
        sheet.appendRow(newRow);
        SpreadsheetApp.flush();
        invalidateTopicsMetaCache_();
        clearCache_({ skipFlush: true, boardId: targetBoardId, lobbyCounts: true });
        bumpBoardVersion_(targetBoardId);
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    return JSONResponse_({ success: true, message: "주제가 추가되었습니다." });
}

/**
 * [v1.7.9] 주제 여러 개를 한 번에 만든다(관리자 전용, addTopics).
 * 입력: { boardId, topicNames: string[] } — 앞뒤 공백·빈 칸은 버리고, 남은 이름은 1~ADD_TOPICS_MAX개.
 * 요청 안에서 겹치는 이름과 이미 있는 주제 이름은 건너뛰고 skipped에 이유와 함께 돌려준다.
 * 받은 순서대로 시트 끝에 이어 붙인다(한 번의 잠금·한 번의 쓰기).
 * 응답: { success, added: string[], skipped: [{ name, reason: "DUPLICATE"|"EXISTS" }], message }
 */
function cleanAddTopicsInput_(rawNames) {
    if (!Array.isArray(rawNames)) {
        return { error: { success: false, code: "INVALID_INPUT", message: "주제 이름 목록 형식이 올바르지 않습니다." } };
    }
    if (rawNames.length > ADD_TOPICS_MAX * 4) {
        return { error: { success: false, code: "INVALID_INPUT", message: "주제는 한 번에 " + ADD_TOPICS_MAX + "개까지 만들 수 있어요." } };
    }
    const names = [];
    for (let i = 0; i < rawNames.length; i++) {
        const raw = rawNames[i];
        if (raw === undefined || raw === null) continue;
        if (typeof raw !== "string") {
            return { error: { success: false, code: "INVALID_INPUT", message: "주제 이름 형식이 올바르지 않습니다." } };
        }
        const clean = normalizeSheetText_(raw);
        if (!clean) continue;
        if (Array.from(clean).length > 50) {
            return { error: { success: false, code: "INVALID_INPUT", message: "주제 이름은 50자 이하로 입력해 주세요. (" + Array.from(clean).slice(0, 10).join("") + "...)" } };
        }
        names.push(clean);
    }
    if (names.length === 0) {
        return { error: { success: false, code: "INVALID_INPUT", message: "주제 이름을 입력해 주세요." } };
    }
    if (names.length > ADD_TOPICS_MAX) {
        return { error: { success: false, code: "INVALID_INPUT", message: "주제는 한 번에 " + ADD_TOPICS_MAX + "개까지 만들 수 있어요." } };
    }
    return { names: names };
}

function handleAddTopics_(data) {
    const auth = requireAdmin_(data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const targetBoardId = String((data && data.boardId) || "").trim();
    if (!targetBoardId) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "프로젝트와 주제 이름을 입력해 주세요." });
    }
    const cleaned = cleanAddTopicsInput_(data && data.topicNames);
    if (cleaned.error) {
        return JSONResponse_(cleaned.error);
    }

    const added = [];
    const skipped = [];
    const lockRes = withScriptLock_(function () {
        const bSheet = getSheet_("Boards");
        if (findActiveRowIndex_(bSheet, "Board_ID", targetBoardId) === -1) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }

        const sheet = getSheet_("Topics");
        const headers = ensureSoftDeleteColumns_(sheet);
        const values = sheet.getDataRange().getValues();
        const bIdx = headers.indexOf("Board_ID");
        const tIdx = headers.indexOf("Topic_Name");
        const sIdx = headers.indexOf("Status");

        const existing = new Set();
        for (let i = 1; i < values.length; i++) {
            if (sIdx !== -1 && isRowDeleted_(values[i][sIdx])) continue;
            if (String(values[i][bIdx]).trim() === targetBoardId) {
                existing.add(normalizeSheetText_(values[i][tIdx]));
            }
        }

        const seen = new Set();
        const baseTime = Date.now();
        const rowsToAppend = [];
        cleaned.names.forEach(function (name) {
            if (seen.has(name)) {
                skipped.push({ name: name, reason: "DUPLICATE" });
                return;
            }
            seen.add(name);
            if (existing.has(name)) {
                skipped.push({ name: name, reason: "EXISTS" });
                return;
            }
            const rowDataObj = {
                "Board_ID": targetBoardId,
                "Topic_Name": "'" + name,
                "Timestamp": new Date(baseTime + rowsToAppend.length).toISOString(),
                "Status": "Active",
                "Deleted_At": "",
                "Deleted_By": "",
                "Delete_Op_ID": "",
                "Deleted_Root": ""
            };
            rowsToAppend.push(headers.map(function (h) {
                return rowDataObj[h] !== undefined ? rowDataObj[h] : "";
            }));
            added.push(name);
        });

        if (rowsToAppend.length > 0) {
            const startRow = sheet.getLastRow() + 1;
            sheet.getRange(startRow, 1, rowsToAppend.length, headers.length).setValues(rowsToAppend);
            SpreadsheetApp.flush();
            invalidateTopicsMetaCache_();
            clearCache_({ skipFlush: true, boardId: targetBoardId, lobbyCounts: true });
            bumpBoardVersion_(targetBoardId);
        }
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    return JSONResponse_({
        success: true,
        added: added,
        skipped: skipped,
        message: added.length > 0
            ? "주제 " + added.length + "개를 추가했습니다."
            : "새로 추가할 주제가 없습니다."
    });
}

function handleDeleteTopic_(data) {
    const auth = requireAdmin_(data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const targetTopic = normalizeSheetText_(data && data.topicName);
    const currentBoardId = String((data && data.boardId) || "").trim();
    let createdOpId = "";
    const shareTargets = [];
    let shareActiveRefs = null;

    const lockRes = withScriptAndCommentLock_(function () {
        const tSheet = getSheet_("Topics");
        const pSheet = contentSheet_("Posts", currentBoardId);
        const cSheet = contentSheet_("Comments", currentBoardId);

        const tValues = tSheet.getDataRange().getValues();
        const tHeaders = tValues[0] || [];
        const tTopicIndex = tHeaders.indexOf("Topic_Name");
        const tBoardIndex = tHeaders.indexOf("Board_ID");
        const tStatusIndex = tHeaders.indexOf("Status");

        const tRowsToDelete = [];
        const tRootSet = {};
        for (let i = 1; i < tValues.length; i++) {
            if (tStatusIndex !== -1 && isRowDeleted_(tValues[i][tStatusIndex])) continue;
            if (normalizeSheetText_(tValues[i][tTopicIndex]) === targetTopic &&
                String(tValues[i][tBoardIndex]).trim() === currentBoardId) {
                tRowsToDelete.push(i + 1);
                tRootSet[i + 1] = true;
            }
        }
        if (tRowsToDelete.length === 0) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "주제를 찾을 수 없습니다." });
        }

        const opId = "op_" + Utilities.getUuid();
        const deletedAt = new Date().toISOString();
        const deletedBy = "teacher_admin";
        createdOpId = opId;

        markRowsSoftDeleted_(tSheet, tRowsToDelete, {
            deletedAt: deletedAt,
            deletedBy: deletedBy,
            opId: opId,
            rootRowSet: tRootSet
        });

        const pValues = pSheet.getDataRange().getValues();
        const pHeaders = pValues[0] || [];
        const pTopicIndex = pHeaders.indexOf("Topic");
        const pBoardIndex = pHeaders.indexOf("Board_ID");
        const pIdIndex = pHeaders.indexOf("Post_ID");
        const pStatusIndex = pHeaders.indexOf("Status");
        const pFileIndex = pHeaders.indexOf("File_ID");
        const postIdSet = {};
        const pRowsToDelete = [];

        for (let i = 1; i < pValues.length; i++) {
            if (pStatusIndex !== -1 && isRowDeleted_(pValues[i][pStatusIndex])) continue;
            if (normalizeSheetText_(pValues[i][pTopicIndex]) === targetTopic &&
                String(pValues[i][pBoardIndex]).trim() === currentBoardId) {
                const pid = String(pValues[i][pIdIndex]).trim();
                if (pid) postIdSet[pid] = true;
                pRowsToDelete.push(i + 1);
                if (pFileIndex !== -1) shareTargets.push(pValues[i][pFileIndex]);
            }
        }
        markRowsSoftDeleted_(pSheet, pRowsToDelete, {
            deletedAt: deletedAt,
            deletedBy: deletedBy,
            opId: opId,
            rootRowSet: {}
        });

        if (Object.keys(postIdSet).length > 0 && cSheet && cSheet.getLastRow() > 1) {
            const cValues = cSheet.getDataRange().getValues();
            const cHeaders = cValues[0] || [];
            const cPostIdIndex = cHeaders.indexOf("Post_ID");
            const cStatusIndex = cHeaders.indexOf("Status");
            const cRowsToDelete = [];

            for (let i = 1; i < cValues.length; i++) {
                if (cStatusIndex !== -1 && isRowDeleted_(cValues[i][cStatusIndex])) continue;
                if (postIdSet[String(cValues[i][cPostIdIndex]).trim()]) {
                    cRowsToDelete.push(i + 1);
                }
            }
            markRowsSoftDeleted_(cSheet, cRowsToDelete, {
                deletedAt: deletedAt,
                deletedBy: deletedBy,
                opId: opId,
                rootRowSet: {}
            });
        }

        SpreadsheetApp.flush();
        invalidateTopicsMetaCache_();
        invalidatePostsMetaCache_();
        clearCache_({ skipFlush: true, boardId: currentBoardId, lobbyCounts: true });
        bumpBoardVersion_(currentBoardId);
        // [v1.7.0] 함께 지운 글들의 첨부 공유를 끌 대상 판정(Drive 호출은 잠금 밖에서)
        shareActiveRefs = judgeActiveRefsForShare_(shareTargets);
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    const shareResult = unshareDriveFilesIfUnused_(shareTargets, {
        boardId: currentBoardId,
        opId: createdOpId,
        activeRefs: shareActiveRefs
    });
    return JSONResponse_(appendDriveShareWarning_({ success: true, opId: createdOpId, message: "완벽하게 삭제되었습니다." }, shareResult));
}

function handleAddComment_(data) {
    perfLap_("before");
    const writeAuth = resolveWriteSession_(data.session);
    if (!writeAuth.ok) {
        return JSONResponse_(writeAuth.error);
    }

    // 댓글의 대상 보드는 소속 글(Post_ID)의 활성 시트 행에서 찾는다. [v1.14.0] Posts 전체 대신 그 글의 행만(결과는 같음).
    const targetPostId = String((data && data.postId) || "").trim();
    perfLap_("auth");
    // [v1.20.5 실측] 행 찾기 도구(시트 호출 5번)는 30명 부하에서 1.0~1.3초, 전체 읽기(1번)는 0.6~0.8초 → 하트와 같은 전체 읽기.
    // 행 번호를 기억해 두고 그 행만 읽는 방법도 재 봤지만(호출 2번) 0.65초로 거의 같아 넣지 않았다.
    const postMeta = findActivePostMetaById_(targetPostId, requestBoardId_(data));
    perfLap_("postFind");
    if (!postMeta) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
    }
    const targetBoardId = postMeta.Board_ID;
    const accessCheck = checkBoardAccessForWrite_(writeAuth, targetBoardId);
    perfLap_("access");
    if (!accessCheck.ok) {
        return JSONResponse_(accessCheck.error);
    }
    // 보이는 범위 검사 (숨긴 주제 또는 타인의 승인 대기 글 -> NOT_FOUND, boardId 불일치 검사보다 먼저 수행해 존재 여부 누출 차단)
    const visCheck = checkPostVisibilityForViewer_(postMeta, writeAuth);
    perfLap_("visibility");
    if (!visCheck.ok) {
        return JSONResponse_(visCheck.error);
    }
    const reqBoardIdForAddComment = String(data.boardId || "").trim();
    if (reqBoardIdForAddComment && reqBoardIdForAddComment !== targetBoardId) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "요청한 프로젝트와 게시글의 프로젝트가 일치하지 않습니다." });
    }

    // 작성자 ID는 서버가 결정(요청의 authorId 무시). 학생 표시 이름은 identity.userName으로 덮어쓴다.
    const authorInfo = resolveAuthorFromSession_(writeAuth);
    const clientRequestId = normalizeClientRequestId_(data && data.requestId);
    // [v1.6.2] 이미 완료된 같은 요청의 중복 재전송은 현재 쓰기 정책(동결·댓글 허용·참여 링크·승인 등) 검사 전에 먼저 확인한다.
    // 돌려주는 값은 캐시에 저장된 과거 결과(commentId 등)뿐이며 새로운 쓰기 권한을 부여하는 것이 아니다.
    if (clientRequestId) {
        const preDedupe = checkRequestDedupe_(targetBoardId, "addComment", clientRequestId, authorInfo.authorId);
        if (preDedupe.hit) {
            return JSONResponse_(preDedupe.conflict ? preDedupe.error : preDedupe.response);
        }
    }

    perfLap_("preDedupe");
    const policyCheck = checkWritePolicy_(writeAuth.session, targetBoardId, "addComment", accessCheck.board);
    perfLap_("prePolicy");
    if (!policyCheck.ok) {
        return JSONResponse_(policyCheck.error);
    }

    // 승인 대기 중인 글에는 공개 후에만 댓글 작성 가능 (관리자 제외)
    if (!writeAuth.isAdmin && visCheck.isPending) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "승인 대기 중인 글은 공개된 후 댓글을 남길 수 있습니다." });
    }

    // Comment_ID는 서버가 결정(요청의 commentId 무시). 학생 표시 이름은 identity.userName으로 덮어쓴다.
    const commenterName = authorInfo.kind === "student"
        ? authorInfo.userName
        : String(data.commenterName || "익명").trim();
    if (authorInfo.kind === "guest" && isReservedGuestName_(commenterName)) {
        return JSONResponse_(reservedGuestNameError_());
    }
    const commentId = "c_" + Utilities.getUuid();

    let dedupeResponse = null;
    let commentCommitted = false;

    // [v1.14.0] 시트 열기는 줄에 서기 전에. 값은 잠금 안에서 새로 읽는다.
    const prewarmedBoards = getSheet_("Boards");
    const prewarmedPosts = contentSheet_("Posts", targetBoardId);
    const prewarmedComments = contentSheet_("Comments", targetBoardId);
    const apiSsId = sheetsApiAvailable_() ? getSpreadsheet_().getId() : "";
    perfLap_("checks");

    // 잠금 안에서 부모 글과 보드가 여전히 Active 및 공개 상태인지 재확인 후 추가
    // [v1.10.2] 부모 글은 Posts 전체 대신 그 행만 읽고(TextFinder), 캐시 무효화는 잠금을 푼 뒤에 한다.
    const lockRes = withCommentLock_(function () {
        perfLap_("lockWait");
        const bSheet = prewarmedBoards || getSheet_("Boards");
        const hintRow = Number(postMeta.rowIndex) >= 2 ? Number(postMeta.rowIndex) : 0;
        const apiVals = (apiSsId && hintRow) ? sheetsApiBatchGet_(apiSsId, ["Boards", contentRange_("Posts", targetBoardId, "1:1"), contentRange_("Posts", targetBoardId, hintRow + ":" + hintRow), contentRange_("Comments", targetBoardId, "1:1"), contentRange_("Comments", targetBoardId, "A:A")]) : null;
        const liveBoardEntry = apiVals ? rowsToActiveRowObject_(apiVals[0], "Board_ID", targetBoardId) : findActiveRowObject_(bSheet, "Board_ID", targetBoardId);
        if (!liveBoardEntry) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }
        perfLap_("boardRecheck");
        let apiPostMeta = null;
        if (apiVals) {
            const pHdr = trimHeaderRow_((apiVals[1] || [])[0]);
            const pRow = ((apiVals[2] || [])[0] || []).slice();
            while (pRow.length < pHdr.length) pRow.push("");
            apiPostMeta = pHdr.length ? buildActivePostMeta_(pHdr, pRow, hintRow, targetPostId) : null;
        }
        const apiCommentsHdr = apiVals ? trimHeaderRow_((apiVals[3] || [])[0]) : null;
        const apiCommentsLastRow = apiVals ? lastRowFromColumnValues_(apiVals[4]) : 0;
        // [v1.14.0] 잠금 밖에서 찾은 행 번호를 먼저 확인한다(머리글+그 행, 시트 호출 2번). 행이 밀렸거나 다르면 원래 방식으로 다시 찾는다.
        const latestPostMeta = apiPostMeta
            || (apiVals ? null : readActivePostMetaAtRow_(prewarmedPosts, postMeta.rowIndex, targetPostId))
            || findActivePostMetaByIdFast_(targetPostId, requestBoardId_(data));
        perfLap_("postRecheck");
        if (!latestPostMeta) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
        }
        if (latestPostMeta.Board_ID !== targetBoardId) {
            return JSONResponse_({ success: false, code: "FORBIDDEN", message: "요청한 프로젝트와 게시글의 프로젝트가 일치하지 않습니다." });
        }
        const latestVis = checkPostVisibilityForViewer_(latestPostMeta, writeAuth);
        perfLap_("visRecheck");
        if (!latestVis.ok) {
            return JSONResponse_(latestVis.error);
        }
        // 잠금 안 최신 행 기준, 화면의 canComment/canReact는 최대 60초 늦을 수 있음
        const latestPolicy = checkWritePolicy_(writeAuth.session, targetBoardId, "addComment", liveBoardEntry.obj, { insideLock: true });
        if (!latestPolicy.ok) {
            return JSONResponse_(latestPolicy.error);
        }
        if (!writeAuth.isAdmin && latestVis.isPending) {
            return JSONResponse_({ success: false, code: "FORBIDDEN", message: "승인 대기 중인 글은 공개된 후 댓글을 남길 수 있습니다." });
        }
        perfLap_("policy");
        const dedupeCheck = clientRequestId ? checkRequestDedupe_(targetBoardId, "addComment", clientRequestId, authorInfo.authorId) : { hit: false };
        perfLap_("dedupeCheck");
        if (dedupeCheck.hit) {
            dedupeResponse = JSONResponse_(dedupeCheck.conflict ? dedupeCheck.error : dedupeCheck.response);
            return null;
        }

        const sheet = prewarmedComments || contentSheet_("Comments", targetBoardId);
        const cLiveHdr = (apiCommentsHdr && apiCommentsHdr.length) ? apiCommentsHdr : readHeaderRow_(sheet);
        const headers = ensureSoftDeleteColumns_(sheet, cLiveHdr);
        perfLap_("headers");
        const rowDataObj = {
            "Board_ID": targetBoardId,
            "Post_ID": targetPostId,
            "Commenter_Name": "'" + commenterName,
            "Comment_Content": "'" + data.commentContent,
            "Timestamp": new Date().toISOString(),
            "Comment_ID": commentId,
            "Author_ID": authorInfo.authorId || "system",
            "Status": "Active",
            "Deleted_At": "",
            "Deleted_By": "",
            "Delete_Op_ID": "",
            "Deleted_Root": ""
        };

        const newRow = headers.map(h => rowDataObj[h] !== undefined ? rowDataObj[h] : "");
        if (apiSsId && apiCommentsHdr && headers.length === cLiveHdr.length && sheetsApiAppendRow_(apiSsId, contentSheetName_("Comments", targetBoardId), newRow, apiCommentsLastRow)) {
            perfLap_("appendRow");
        } else {
            sheet.appendRow(newRow);
            perfLap_("appendRow");
            SpreadsheetApp.flush();
        }
        commentCommitted = true;
        perfLap_("flush");
        return null;
    });
    // [v1.20.5] 같은 요청 기록은 줄에서 나온 뒤에 남긴다(글 올리기와 같음). 다시 보내기는 응답이 끊긴 뒤 몇 초 뒤에 오므로
    // 그 사이 틈(약 0.1초)에 같은 요청이 들어올 일은 사실상 없다. 줄 안의 확인(checkRequestDedupe_)은 그대로 둔다.
    if (commentCommitted && clientRequestId) {
        try {
            saveRequestDedupe_(targetBoardId, "addComment", clientRequestId, authorInfo.authorId, {
                success: true,
                commentId: commentId,
                message: "댓글이 등록되었습니다."
            });
        } catch (e) { console.error("addComment 같은 요청 기록 실패: ", e); }
        perfLap_("dedupeSave");
    }

    // [v1.10.2] 캐시 세대·보드 버전은 행을 붙이고 flush한 뒤라면 잠금 밖에서 바꿔도 된다.
    // getBoardData는 읽기 전후 세대를 비교해 바뀌었으면 캐시에 넣지 않고, 그 전에 넣은 옛 캐시는 세대가 바뀌어 쓰이지 않는다.
    if (commentCommitted) {
        try {
            invalidateContentWriteCaches_(targetBoardId);
        } catch (err) {
            console.error("addComment 캐시 무효화 실패 (응답 성공 유지): ", err);
        }
    }
    if (lockRes) {
        return lockRes;
    }
    if (dedupeResponse) {
        return dedupeResponse;
    }

    return JSONResponse_({ success: true, commentId: commentId, message: "댓글이 등록되었습니다." });
}

function handleDeleteComment_(data) {
    const writeAuth = resolveWriteSession_(data.session);
    if (!writeAuth.ok) {
        return JSONResponse_(writeAuth.error);
    }

    const commentMeta = findActiveCommentMetaById_(data.commentId, requestBoardId_(data));
    if (!commentMeta) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "댓글을 찾을 수 없습니다." });
    }
    const targetBoardId = commentMeta.Board_ID;
    const accessCheck = checkBoardAccessForWrite_(writeAuth, targetBoardId);
    if (!accessCheck.ok) {
        return JSONResponse_(accessCheck.error);
    }
    if (commentMeta.postMeta) {
        const visCheck = checkPostVisibilityForViewer_(commentMeta.postMeta, writeAuth);
        if (!visCheck.ok) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "댓글을 찾을 수 없습니다." });
        }
    }
    const reqBoardId = String(data.boardId || "").trim();
    if (reqBoardId && reqBoardId !== targetBoardId) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "요청한 프로젝트와 댓글의 프로젝트가 일치하지 않습니다." });
    }
    const policyCheck = checkWritePolicy_(writeAuth.session, targetBoardId, "deleteComment", accessCheck.board);
    if (!policyCheck.ok) {
        return JSONResponse_(policyCheck.error);
    }

    let createdOpId = "";
    const lockRes = withScriptAndCommentLock_(function () {
        const latestCommentMeta = findActiveCommentMetaById_(data.commentId, requestBoardId_(data));
        if (!latestCommentMeta || latestCommentMeta.Board_ID !== targetBoardId) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "댓글을 찾을 수 없습니다." });
        }
        if (latestCommentMeta.postMeta) {
            const latestVis = checkPostVisibilityForViewer_(latestCommentMeta.postMeta, writeAuth);
            if (!latestVis.ok) {
                return JSONResponse_({ success: false, code: "NOT_FOUND", message: "댓글을 찾을 수 없습니다." });
            }
        }
        const latestBoardEntry = findActiveRowObject_(getSheet_("Boards"), "Board_ID", targetBoardId);
        if (!latestBoardEntry) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }
        const latestBoardMeta = latestBoardEntry.obj;
        const latestPolicy = checkWritePolicy_(writeAuth.session, targetBoardId, "deleteComment", latestBoardMeta, { insideLock: true });
        if (!latestPolicy.ok) {
            return JSONResponse_(latestPolicy.error);
        }
        const sheet = contentSheet_("Comments", targetBoardId);
        const rowIndex = latestCommentMeta.rowIndex;
        if (!verifyOwnership_(sheet, "Comment_ID", data.commentId, writeAuth.session)) {
            return JSONResponse_({ success: false, code: "FORBIDDEN", message: "이 댓글을 삭제할 권한이 없습니다." });
        }

        const opId = "op_" + Utilities.getUuid();
        createdOpId = opId;
        const rootSet = {};
        rootSet[rowIndex] = true;
        markRowsSoftDeleted_(sheet, [rowIndex], {
            deletedAt: new Date().toISOString(),
            deletedBy: resolveAuthorFromSession_(writeAuth).authorId || "system",
            opId: opId,
            rootRowSet: rootSet
        });
        SpreadsheetApp.flush();
        // [오류 방지] 캐시 세대·보드 버전은 잠금 안에서 바꾼다. 잠금을 푼 뒤 바꾸면 그 사이 다른 요청이 옛 캐시를 다시 채울 수 있다.
        invalidateContentWriteCaches_(targetBoardId);
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    return JSONResponse_({ success: true, opId: createdOpId });
}

function handleEditComment_(data) {
    const writeAuth = resolveWriteSession_(data.session);
    if (!writeAuth.ok) {
        return JSONResponse_(writeAuth.error);
    }

    const commentMeta = findActiveCommentMetaById_(data.commentId, requestBoardId_(data));
    if (!commentMeta) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "댓글을 찾을 수 없습니다." });
    }
    const targetBoardId = commentMeta.Board_ID;
    const accessCheck = checkBoardAccessForWrite_(writeAuth, targetBoardId);
    if (!accessCheck.ok) {
        return JSONResponse_(accessCheck.error);
    }
    if (commentMeta.postMeta) {
        const visCheck = checkPostVisibilityForViewer_(commentMeta.postMeta, writeAuth);
        if (!visCheck.ok) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "댓글을 찾을 수 없습니다." });
        }
    }
    const reqBoardId = String(data.boardId || "").trim();
    if (reqBoardId && reqBoardId !== targetBoardId) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "요청한 프로젝트와 댓글의 프로젝트가 일치하지 않습니다." });
    }
    const policyCheck = checkWritePolicy_(writeAuth.session, targetBoardId, "editComment", accessCheck.board);
    if (!policyCheck.ok) {
        return JSONResponse_(policyCheck.error);
    }

    const lockRes = withScriptAndCommentLock_(function () {
        const latestCommentMeta = findActiveCommentMetaById_(data.commentId, requestBoardId_(data));
        if (!latestCommentMeta || latestCommentMeta.Board_ID !== targetBoardId) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "댓글을 찾을 수 없습니다." });
        }
        if (latestCommentMeta.postMeta) {
            const latestVis = checkPostVisibilityForViewer_(latestCommentMeta.postMeta, writeAuth);
            if (!latestVis.ok) {
                return JSONResponse_({ success: false, code: "NOT_FOUND", message: "댓글을 찾을 수 없습니다." });
            }
        }
        const latestBoardEntry = findActiveRowObject_(getSheet_("Boards"), "Board_ID", targetBoardId);
        if (!latestBoardEntry) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }
        const latestBoardMeta = latestBoardEntry.obj;
        const latestPolicy = checkWritePolicy_(writeAuth.session, targetBoardId, "editComment", latestBoardMeta, { insideLock: true });
        if (!latestPolicy.ok) {
            return JSONResponse_(latestPolicy.error);
        }
        const sheet = contentSheet_("Comments", targetBoardId);
        const rowIndex = latestCommentMeta.rowIndex;
        if (!verifyOwnership_(sheet, "Comment_ID", data.commentId, writeAuth.session)) {
            return JSONResponse_({ success: false, code: "FORBIDDEN", message: "이 댓글을 수정할 권한이 없습니다." });
        }

        const headers = sheet.getDataRange().getValues()[0];
        const contentIndex = headers.indexOf("Comment_Content") + 1;
        sheet.getRange(rowIndex, contentIndex).setValue("'" + data.newContent);
        SpreadsheetApp.flush();
        // [오류 방지] 캐시 세대·보드 버전은 잠금 안에서 바꾼다. 잠금을 푼 뒤 바꾸면 그 사이 다른 요청이 옛 캐시를 다시 채울 수 있다.
        invalidateContentWriteCaches_(targetBoardId);
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    return JSONResponse_({ success: true });
}

function handleDeletePost_(data) {
    const writeAuth = resolveWriteSession_(data.session);
    if (!writeAuth.ok) {
        return JSONResponse_(writeAuth.error);
    }

    const postMeta = findActivePostMetaById_(data.postId, requestBoardId_(data));
    if (!postMeta) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
    }
    const targetBoardId = postMeta.Board_ID;
    const accessCheck = checkBoardAccessForWrite_(writeAuth, targetBoardId);
    if (!accessCheck.ok) {
        return JSONResponse_(accessCheck.error);
    }
    const visCheck = checkPostVisibilityForViewer_(postMeta, writeAuth);
    if (!visCheck.ok) {
        return JSONResponse_(visCheck.error);
    }
    const reqBoardId = String(data.boardId || "").trim();
    if (reqBoardId && reqBoardId !== targetBoardId) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "요청한 프로젝트와 게시글의 프로젝트가 일치하지 않습니다." });
    }
    const policyCheck = checkWritePolicy_(writeAuth.session, targetBoardId, "deletePost", accessCheck.board);
    if (!policyCheck.ok) {
        return JSONResponse_(policyCheck.error);
    }

    let createdOpId = "";
    let shareTargets = [];
    let shareActiveRefs = null;
    const lockRes = withScriptAndCommentLock_(function () {
        const sheet = contentSheet_("Posts", targetBoardId);
        const cSheet = contentSheet_("Comments", targetBoardId);
        const targetId = String(data.postId || "").trim();
        const latestPostMeta = findActivePostMetaById_(targetId, requestBoardId_(data));
        if (!latestPostMeta || latestPostMeta.Board_ID !== targetBoardId) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
        }
        const latestVis = checkPostVisibilityForViewer_(latestPostMeta, writeAuth);
        if (!latestVis.ok) {
            return JSONResponse_(latestVis.error);
        }
        const latestBoardEntry = findActiveRowObject_(getSheet_("Boards"), "Board_ID", targetBoardId);
        if (!latestBoardEntry) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }
        const latestBoardMeta = latestBoardEntry.obj;
        const latestPolicy = checkWritePolicy_(writeAuth.session, targetBoardId, "deletePost", latestBoardMeta, { insideLock: true });
        if (!latestPolicy.ok) {
            return JSONResponse_(latestPolicy.error);
        }
        const rowIndex = latestPostMeta.rowIndex;
        if (!verifyOwnership_(sheet, "Post_ID", targetId, writeAuth.session)) {
            return JSONResponse_({ success: false, code: "FORBIDDEN", message: "이 게시글을 삭제할 권한이 없습니다." });
        }

        const opId = "op_" + Utilities.getUuid();
        const deletedAt = new Date().toISOString();
        const deletedBy = resolveAuthorFromSession_(writeAuth).authorId || "system";
        createdOpId = opId;

        const rootSet = {};
        rootSet[rowIndex] = true;
        markRowsSoftDeleted_(sheet, [rowIndex], {
            deletedAt: deletedAt,
            deletedBy: deletedBy,
            opId: opId,
            rootRowSet: rootSet
        });

        if (cSheet && cSheet.getLastRow() > 1) {
            const cValues = cSheet.getDataRange().getValues();
            const cHeaders = cValues[0] || [];
            const cPostIdIndex = cHeaders.indexOf("Post_ID");
            const cStatusIndex = cHeaders.indexOf("Status");
            const cRowsToDelete = [];
            for (let i = 1; i < cValues.length; i++) {
                if (cStatusIndex !== -1 && isRowDeleted_(cValues[i][cStatusIndex])) continue;
                if (String(cValues[i][cPostIdIndex]).trim() === targetId) {
                    cRowsToDelete.push(i + 1);
                }
            }
            markRowsSoftDeleted_(cSheet, cRowsToDelete, {
                deletedAt: deletedAt,
                deletedBy: deletedBy,
                opId: opId,
                rootRowSet: {}
            });
        }
        SpreadsheetApp.flush();
        runBestEffortCacheSteps_("deletePost 커밋 후 캐시·버전 무효화", [
            function () { invalidatePostsMetaCache_(); },
            function () { clearCache_({ skipFlush: true, boardId: targetBoardId, lobbyCounts: true }); },
            function () { bumpBoardVersion_(targetBoardId); }
        ]);
        // [v1.7.0] 지운 글의 첨부 공유를 끌 대상과 활성 참조 판정(Drive 호출은 잠금 밖에서)
        shareTargets = [latestPostMeta.File_ID];
        shareActiveRefs = judgeActiveRefsForShare_(shareTargets);
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    const shareResult = unshareDriveFilesIfUnused_(shareTargets, {
        boardId: targetBoardId,
        opId: createdOpId,
        activeRefs: shareActiveRefs
    });
    return JSONResponse_(appendDriveShareWarning_({ success: true, opId: createdOpId }, shareResult));
}

function handleEditPost_(data) {
    const writeAuth = resolveWriteSession_(data.session);
    if (!writeAuth.ok) {
        return JSONResponse_(writeAuth.error);
    }

    const targetPostId = String((data && data.postId) || "").trim();
    const postMeta = findActivePostMetaById_(targetPostId, requestBoardId_(data));
    if (!postMeta) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
    }
    const targetBoardId = postMeta.Board_ID;
    const accessCheck = checkBoardAccessForWrite_(writeAuth, targetBoardId);
    if (!accessCheck.ok) {
        return JSONResponse_(accessCheck.error);
    }
    const visCheck = checkPostVisibilityForViewer_(postMeta, writeAuth);
    if (!visCheck.ok) {
        return JSONResponse_(visCheck.error);
    }
    const reqBoardId = String(data.boardId || "").trim();
    if (reqBoardId && reqBoardId !== targetBoardId) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "요청한 프로젝트와 게시글의 프로젝트가 일치하지 않습니다." });
    }
    const policyCheck = checkWritePolicy_(writeAuth.session, targetBoardId, "editPost", accessCheck.board);
    if (!policyCheck.ok) {
        return JSONResponse_(policyCheck.error);
    }

    // 잠금 밖 외부 호출(링크 미리보기·새 파일 업로드) 전에 소유권을 1차 확인한다(잠금 내 재검증 유지).
    if (!verifyOwnership_(contentSheet_("Posts", targetBoardId), "Post_ID", targetPostId, writeAuth.session)) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "이 게시글을 수정할 권한이 없습니다." });
    }

    // [2026-11-27] M5 링크 검증 (link 미전달=유지, 빈 문자열=제거, URL=검증 후 잠금 밖 미리보기 생성)
    let linkAction = "keep";
    let newLinkData = null;
    if (Object.prototype.hasOwnProperty.call(data, "link") && data.link !== undefined) {
        if (data.link === null) {
            linkAction = "clear";
        } else {
            const linkValidation = normalizeAndValidateLinkUrl_(data.link, { allowEmpty: true });
            if (!linkValidation.ok) {
                return JSONResponse_(linkValidation.error);
            }
            if (!linkValidation.url) {
                linkAction = "clear";
            } else {
                linkAction = "set";
                const editActorId = resolveAuthorFromSession_(writeAuth).authorId || "anon";
                newLinkData = resolveLinkDataForSave_(linkValidation, editActorId);
            }
        }
    }

    // [2026-11-27] M5 첨부 교체(file) 또는 제거(removeFile) 검증 및 잠금 밖 업로드
    const hasFileReplace = Boolean(data.file && typeof data.file === "object" && (data.file.fileData || data.file.fileName));
    const removeFileFlag = !hasFileReplace && data.removeFile === true;
    let validatedFile = null;
    if (hasFileReplace) {
        validatedFile = validateUploadFile_(data.file.fileData, data.file.fileName, data.file.fileMimeType);
        if (!validatedFile.ok) {
            return JSONResponse_(validatedFile.error);
        }
    }

    let uploadedFileId = "";
    let uploadedFileMimeType = "";
    if (validatedFile) {
        const verifiedBoardName = normalizeSheetText_(accessCheck.board.Board_Name);
        const authorInfo = resolveAuthorFromSession_(writeAuth);
        const authorName = authorInfo.kind === "student"
            ? authorInfo.userName
            : (writeAuth.isAdmin ? "관리자" : "익명");
        try {
            const uploadResult = uploadFileToDrive_(
                data.file.fileData,
                data.file.fileName,
                validatedFile.mime,
                verifiedBoardName,
                authorName,
                validatedFile
            );
            uploadedFileId = uploadResult.fileId;
            uploadedFileMimeType = uploadResult.fileMimeType;
        } catch (e) {
            console.error("첨부 교체 업로드 실패: ", e);
            return JSONResponse_({
                success: false,
                errorType: "UPLOAD_FAILED",
                message: "첨부 파일을 올리지 못했습니다. 변경은 저장되지 않았으니 다시 시도해 주세요."
            });
        }
    }

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(WRITE_LOCK_WAIT_MS)) {
        trashDriveFileSafe_(uploadedFileId);
        return JSONResponse_({ success: false, code: "LOCK_BUSY", message: "서버가 혼잡합니다. 잠시 후 다시 시도해 주세요." });
    }

    let lockErrorResponse = null;
    let finalFileId = "";
    let finalFileMimeType = "";
    let finalLinkObj = null;
    let finalApproval = "Approved";
    let committed = false;
    let shareTargets = [];
    let shareActiveRefs = null;
    try {
        const sheet = contentSheet_("Posts", targetBoardId);
        const latestPostMeta = findActivePostMetaById_(targetPostId, requestBoardId_(data));
        if (!latestPostMeta || latestPostMeta.Board_ID !== targetBoardId) {
            trashDriveFileSafe_(uploadedFileId);
            lockErrorResponse = JSONResponse_({ success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
        } else {
            const latestVis = checkPostVisibilityForViewer_(latestPostMeta, writeAuth);
            if (!latestVis.ok) {
                trashDriveFileSafe_(uploadedFileId);
                lockErrorResponse = JSONResponse_(latestVis.error);
            } else {
                const latestBoardEntry = findActiveRowObject_(getSheet_("Boards"), "Board_ID", targetBoardId);
                if (!latestBoardEntry) {
                    trashDriveFileSafe_(uploadedFileId);
                    lockErrorResponse = JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
                } else {
                    const latestBoardMeta = latestBoardEntry.obj;
                    const latestPolicy = checkWritePolicy_(writeAuth.session, targetBoardId, "editPost", latestBoardMeta, { insideLock: true });
                    if (!latestPolicy.ok) {
                        trashDriveFileSafe_(uploadedFileId);
                        lockErrorResponse = JSONResponse_(latestPolicy.error);
                    } else if (!verifyOwnership_(sheet, "Post_ID", targetPostId, writeAuth.session)) {
                        trashDriveFileSafe_(uploadedFileId);
                        lockErrorResponse = JSONResponse_({ success: false, code: "FORBIDDEN", message: "이 게시글을 수정할 권한이 없습니다." });
                    } else {
                        const rowIndex = latestPostMeta.rowIndex;
                        ensureSoftDeleteColumns_(sheet);
                        ensureColumns_(sheet, POST_M4_COLUMNS);
                        const headers = ensureColumns_(sheet, POST_M5_COLUMNS);
                        const rowVals = sheet.getRange(rowIndex, 1, 1, headers.length).getValues()[0];

                        const nameIdx = headers.indexOf("Name");
                        const contentIdx = headers.indexOf("Content");

                        // [v1.22.1] '승인 후 게시' 프로젝트에서 학생·손님이 승인된 글을 고치면 다시 승인 대기로 둔다.
                        // 확인 전 내용이 잠깐이라도 보이지 않게 내용보다 먼저 적는다. 바뀐 것이 없으면 그대로 둔다.
                        const approvalIdx = headers.indexOf("Approval");
                        finalApproval = approvalIdx !== -1 ? normalizePostApproval_(rowVals[approvalIdx]) : "Approved";
                        const cellText = function (columnName) {
                            const idx = headers.indexOf(columnName);
                            return idx === -1 ? "" : normalizeSheetText_(rowVals[idx]);
                        };
                        const postChanged = Boolean(uploadedFileId)
                            || (removeFileFlag && cellText("File_ID") !== "")
                            || (data.name !== undefined && normalizeSheetText_(data.name) !== cellText("Name"))
                            || (data.content !== undefined && normalizeSheetText_(data.content) !== cellText("Content"))
                            || (linkAction === "clear" && cellText("Link_URL") !== "")
                            || (linkAction === "set" && Boolean(newLinkData) && normalizeSheetText_(newLinkData.url) !== cellText("Link_URL"));
                        const approvalReset = !writeAuth.isAdmin && approvalIdx !== -1 && finalApproval !== "Pending"
                            && postChanged && extractBoardPolicy_(latestBoardMeta).requireApproval;
                        if (approvalReset) {
                            sheet.getRange(rowIndex, approvalIdx + 1).setValue("Pending");
                            finalApproval = "Pending";
                        }

                        if (data.name !== undefined && nameIdx !== -1) {
                            sheet.getRange(rowIndex, nameIdx + 1).setValue("'" + data.name);
                        }
                        if (data.content !== undefined && contentIdx !== -1) {
                            sheet.getRange(rowIndex, contentIdx + 1).setValue("'" + data.content);
                        }

                        // 링크 업데이트 (keep=유지, clear=비움, set=새 미리보기 저장)
                        const linkUrlIdx = headers.indexOf("Link_URL");
                        const linkTitleIdx = headers.indexOf("Link_Title");
                        const linkDescIdx = headers.indexOf("Link_Description");
                        const linkImgIdx = headers.indexOf("Link_Image");
                        const linkSiteIdx = headers.indexOf("Link_Site");
                        const linkKindIdx = headers.indexOf("Link_Kind");
                        if (linkAction === "clear") {
                            if (linkUrlIdx !== -1) sheet.getRange(rowIndex, linkUrlIdx + 1).setValue("");
                            if (linkTitleIdx !== -1) sheet.getRange(rowIndex, linkTitleIdx + 1).setValue("");
                            if (linkDescIdx !== -1) sheet.getRange(rowIndex, linkDescIdx + 1).setValue("");
                            if (linkImgIdx !== -1) sheet.getRange(rowIndex, linkImgIdx + 1).setValue("");
                            if (linkSiteIdx !== -1) sheet.getRange(rowIndex, linkSiteIdx + 1).setValue("");
                            if (linkKindIdx !== -1) sheet.getRange(rowIndex, linkKindIdx + 1).setValue("");
                            finalLinkObj = null;
                        } else if (linkAction === "set" && newLinkData) {
                            if (linkUrlIdx !== -1) sheet.getRange(rowIndex, linkUrlIdx + 1).setValue("'" + newLinkData.url);
                            if (linkTitleIdx !== -1) sheet.getRange(rowIndex, linkTitleIdx + 1).setValue(newLinkData.title ? ("'" + newLinkData.title) : "");
                            if (linkDescIdx !== -1) sheet.getRange(rowIndex, linkDescIdx + 1).setValue(newLinkData.description ? ("'" + newLinkData.description) : "");
                            if (linkImgIdx !== -1) sheet.getRange(rowIndex, linkImgIdx + 1).setValue(newLinkData.image ? ("'" + newLinkData.image) : "");
                            if (linkSiteIdx !== -1) sheet.getRange(rowIndex, linkSiteIdx + 1).setValue(newLinkData.site ? ("'" + newLinkData.site) : "");
                            if (linkKindIdx !== -1) sheet.getRange(rowIndex, linkKindIdx + 1).setValue(newLinkData.kind || "");
                            finalLinkObj = newLinkData;
                        } else {
                            const existingRowObj = {};
                            for (let c = 0; c < headers.length; c++) existingRowObj[headers[c]] = rowVals[c];
                            finalLinkObj = buildPostLinkObjectFromRow_(existingRowObj);
                        }

                        // 첨부 교체/제거: 옛 파일은 지우지 않고 Replaced_File_IDs에 누적 기록
                        const fileIdIdx = headers.indexOf("File_ID");
                        const fileMimeIdx = headers.indexOf("File_MimeType");
                        const replacedIdx = headers.indexOf("Replaced_File_IDs");
                        const oldFileId = fileIdIdx !== -1 ? normalizeSheetText_(rowVals[fileIdIdx]) : "";
                        const oldFileMime = fileMimeIdx !== -1 ? normalizeSheetText_(rowVals[fileMimeIdx]) : "";
                        const oldReplacedRaw = replacedIdx !== -1 ? normalizeSheetText_(rowVals[replacedIdx]) : "";

                        finalFileId = oldFileId;
                        finalFileMimeType = oldFileMime;

                        if (uploadedFileId) {
                            if (fileIdIdx !== -1) sheet.getRange(rowIndex, fileIdIdx + 1).setValue(uploadedFileId);
                            if (fileMimeIdx !== -1) sheet.getRange(rowIndex, fileMimeIdx + 1).setValue(uploadedFileMimeType);
                            if (oldFileId && oldFileId !== uploadedFileId && replacedIdx !== -1) {
                                const merged = appendReplacedFileId_(oldReplacedRaw, oldFileId);
                                sheet.getRange(rowIndex, replacedIdx + 1).setValue("'" + merged);
                            }
                            finalFileId = uploadedFileId;
                            finalFileMimeType = uploadedFileMimeType;
                        } else if (removeFileFlag) {
                            if (fileIdIdx !== -1) sheet.getRange(rowIndex, fileIdIdx + 1).setValue("");
                            if (fileMimeIdx !== -1) sheet.getRange(rowIndex, fileMimeIdx + 1).setValue("");
                            if (oldFileId && replacedIdx !== -1) {
                                const merged = appendReplacedFileId_(oldReplacedRaw, oldFileId);
                                sheet.getRange(rowIndex, replacedIdx + 1).setValue("'" + merged);
                            }
                            finalFileId = "";
                            finalFileMimeType = "";
                        }

                        SpreadsheetApp.flush();
                        committed = true;
                        runBestEffortCacheSteps_("editPost 커밋 후 캐시·버전 무효화", [
                            function () { if (approvalReset) invalidatePostsMetaCache_(); },
                            function () { clearCache_({ skipFlush: true, boardId: targetBoardId, lobbyCounts: Boolean(uploadedFileId || removeFileFlag || approvalReset) }); },
                            function () { bumpBoardVersion_(targetBoardId); }
                        ]);
                        // [v1.7.0] 교체·제거된 옛 첨부만 공유를 끈다(새 파일은 그대로). Drive 호출은 잠금 밖에서.
                        if (oldFileId && ((uploadedFileId && oldFileId !== uploadedFileId) || removeFileFlag)) {
                            shareTargets = [oldFileId];
                            shareActiveRefs = judgeActiveRefsForShare_(shareTargets);
                        }
                    }
                }
            }
        }
    } catch (err) {
        if (!committed) {
            trashDriveFileSafe_(uploadedFileId);
            throw err;
        }
        console.error("editPost 커밋 후 부가 작업 실패 (응답 성공 유지): ", err);
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }

    if (lockErrorResponse) {
        return lockErrorResponse;
    }

    const shareResult = unshareDriveFilesIfUnused_(shareTargets, {
        boardId: targetBoardId,
        opId: "edit_" + targetPostId,
        activeRefs: shareActiveRefs
    });
    return JSONResponse_(appendDriveShareWarning_({
        success: true,
        fileId: finalFileId,
        fileMimeType: finalFileMimeType,
        link: finalLinkObj,
        approval: finalApproval
    }, shareResult));
}

function handleMovePost_(data) {
    const writeAuth = resolveWriteSession_(data.session);
    if (!writeAuth.ok) {
        return JSONResponse_(writeAuth.error);
    }

    const postMeta = findActivePostMetaById_(data.postId, requestBoardId_(data));
    if (!postMeta) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
    }
    const targetBoardId = postMeta.Board_ID;
    const accessCheck = checkBoardAccessForWrite_(writeAuth, targetBoardId);
    if (!accessCheck.ok) {
        return JSONResponse_(accessCheck.error);
    }

    const visCheck = checkPostVisibilityForViewer_(postMeta, writeAuth);
    if (!visCheck.ok) {
        return JSONResponse_(visCheck.error);
    }

    const reqBoardId = String(data.boardId || "").trim();
    if (reqBoardId && reqBoardId !== targetBoardId) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "다른 프로젝트로 게시글을 이동할 수 없습니다." });
    }

    const policyCheck = checkWritePolicy_(writeAuth.session, targetBoardId, "movePost", accessCheck.board);
    if (!policyCheck.ok) {
        return JSONResponse_(policyCheck.error);
    }

    // [2026-09-14] 예전 구현은 Posts 시트 전체를 getValues -> splice -> setValues 로
    // 다시 썼다. 읽고 쓰는 사이(1~3초)에 다른 사용자가 추가/수정/삭제한 내용이
    // 통째로 사라지거나 되살아났다. 이제 Topic과 Sort_Order 두 셀만 고친다.
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(WRITE_LOCK_WAIT_MS)) {
        return JSONResponse_({ success: false, code: "LOCK_BUSY", message: "서버가 혼잡합니다. 잠시 후 다시 시도해 주세요." });
    }

    try {
        const sheet = contentSheet_("Posts", targetBoardId);
        const values = sheet.getDataRange().getValues();
        const headers = values[0];
        const idIdx = headers.indexOf("Post_ID");
        const topicIdx = headers.indexOf("Topic");
        const boardIdx = headers.indexOf("Board_ID");
        const orderIdx = headers.indexOf("Sort_Order");
        const statusIdx = headers.indexOf("Status");
        const authorIdx = headers.indexOf("Author_ID");
        const approvalIdx = headers.indexOf("Approval");

        if (orderIdx === -1) {
            return JSONResponse_({ success: false, message: "Sort_Order 컬럼이 없습니다. 페이지를 새로고침한 뒤 다시 시도해 주세요." });
        }

        const targetId = String(data.postId).trim();
        const nextId = data.nextPostId ? String(data.nextPostId).trim() : "";
        const newTopic = normalizeSheetText_(data.newTopic);

        const STEP = 1000000;
        let sourceRow = -1;
        let boardId = "";
        let sourcePostMeta = null;

        // boardId는 항상 활성 source 행의 Board_ID에서만 도출한다 (클라이언트 data.boardId 불신, Deleted 제외)
        for (let i = 1; i < values.length; i++) {
            if (statusIdx !== -1 && isRowDeleted_(values[i][statusIdx])) continue;
            if (String(values[i][idIdx]).trim() === targetId) {
                sourceRow = i + 1;
                boardId = String(values[i][boardIdx]).trim();
                sourcePostMeta = {
                    rowIndex: sourceRow,
                    Post_ID: targetId,
                    Board_ID: boardId,
                    Topic: topicIdx !== -1 ? normalizeSheetText_(values[i][topicIdx]) : "",
                    Author_ID: authorIdx !== -1 ? normalizeAuthorIdForCompare_(values[i][authorIdx]) : "",
                    Approval: approvalIdx !== -1 ? normalizePostApproval_(values[i][approvalIdx]) : "Approved"
                };
                break;
            }
        }
        if (sourceRow === -1 || !boardId) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
        }
        const latestSourceVis = checkPostVisibilityForViewer_(sourcePostMeta, writeAuth);
        if (!latestSourceVis.ok) {
            return JSONResponse_(latestSourceVis.error);
        }
        if ((reqBoardId && reqBoardId !== boardId) || boardId !== targetBoardId) {
            return JSONResponse_({ success: false, code: "FORBIDDEN", message: "다른 프로젝트로 게시글을 이동할 수 없습니다." });
        }

        const latestBoardEntry = findActiveRowObject_(getSheet_("Boards"), "Board_ID", boardId);
        if (!latestBoardEntry) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }
        const latestBoardMeta = latestBoardEntry.obj;
        const latestPolicy = checkWritePolicy_(writeAuth.session, boardId, "movePost", latestBoardMeta, { insideLock: true });
        if (!latestPolicy.ok) {
            return JSONResponse_(latestPolicy.error);
        }

        if (!verifyOwnership_(sheet, "Post_ID", targetId, writeAuth.session)) {
            return JSONResponse_({ success: false, code: "FORBIDDEN", message: "이 게시글을 이동할 권한이 없습니다." });
        }

        // (2) newTopic이 그 보드에서 허용된 주제인지 확인 (활성 Topics ∪ 해당 보드 활성 Posts의 Topic, 비관리자는 숨김 주제 제외)
        if (!isAllowedTopicForBoard_(boardId, newTopic, values, writeAuth.isAdmin)) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "해당 프로젝트에 존재하지 않는 주제입니다." });
        }

        // (3) nextPostId가 있으면 같은 보드 활성 글이며 요청자에게 보이는 글인지 확인
        if (nextId) {
            let nextRowBoardId = null;
            let nextPostMeta = null;
            for (let i = 1; i < values.length; i++) {
                if (statusIdx !== -1 && isRowDeleted_(values[i][statusIdx])) continue;
                if (String(values[i][idIdx]).trim() === nextId) {
                    nextRowBoardId = String(values[i][boardIdx]).trim();
                    nextPostMeta = {
                        rowIndex: i + 1,
                        Post_ID: nextId,
                        Board_ID: nextRowBoardId,
                        Topic: topicIdx !== -1 ? normalizeSheetText_(values[i][topicIdx]) : "",
                        Author_ID: authorIdx !== -1 ? normalizeAuthorIdForCompare_(values[i][authorIdx]) : "",
                        Approval: approvalIdx !== -1 ? normalizePostApproval_(values[i][approvalIdx]) : "Approved"
                    };
                    break;
                }
            }
            if (!nextRowBoardId || nextRowBoardId !== boardId) {
                return JSONResponse_({ success: false, code: "FORBIDDEN", message: "같은 프로젝트의 게시글 기준으로만 이동할 수 있습니다." });
            }
            const nextVis = checkPostVisibilityForViewer_(nextPostMeta, writeAuth);
            if (!nextVis.ok) {
                return JSONResponse_(nextVis.error);
            }
        }

        // 옮겨 갈 섹션의 활성 형제 글들을 화면과 같은 순서로 모은다 (자기 자신 및 Deleted 제외)
        const tsIdx = headers.indexOf("Timestamp");
        const siblings = [];
        let hasBlank = false;
        for (let i = 1; i < values.length; i++) {
            if (statusIdx !== -1 && isRowDeleted_(values[i][statusIdx])) continue;
            const rowId = String(values[i][idIdx]).trim();
            if (rowId === targetId) continue;
            if (String(values[i][boardIdx]).trim() !== boardId) continue;
            if (normalizeSheetText_(values[i][topicIdx]) !== newTopic) continue;
            const raw = values[i][orderIdx];
            const blank = raw === "" || raw === null || isNaN(Number(raw));
            if (blank) hasBlank = true;
            siblings.push({
                id: rowId,
                row: i + 1,
                blank: blank,
                order: blank ? 0 : Number(raw),
                ts: tsIdx === -1 ? 0 : (new Date(values[i][tsIdx]).getTime() || 0)
            });
        }
        siblings.sort(function (a, b) {
            if (a.blank !== b.blank) return a.blank ? 1 : -1;
            if (a.order !== b.order) return a.order - b.order;
            return a.ts - b.ts;
        });

        // 끼워 넣을 위치 (nextPostId 앞자리, 없으면 맨 뒤)
        let insertPos = siblings.length;
        if (nextId) {
            for (let k = 0; k < siblings.length; k++) {
                if (siblings[k].id === nextId) { insertPos = k; break; }
            }
        }

        let before = insertPos > 0 ? siblings[insertPos - 1].order : null;
        let after = insertPos < siblings.length ? siblings[insertPos].order : null;

        // 빈 값이 섞여 있거나 간격이 고갈된 경우에만 해당 섹션을 다시 번호 매긴다
        if (hasBlank || (before !== null && after !== null && (after - before) < 2)) {
            for (let k = 0; k < siblings.length; k++) {
                siblings[k].order = (k + 1) * STEP;
                sheet.getRange(siblings[k].row, orderIdx + 1).setValue(siblings[k].order);
            }
            before = insertPos > 0 ? siblings[insertPos - 1].order : null;
            after = insertPos < siblings.length ? siblings[insertPos].order : null;
        }

        let newOrder;
        if (before === null && after === null) newOrder = STEP;
        else if (before === null) newOrder = after - STEP;
        else if (after === null) newOrder = before + STEP;
        else newOrder = (before + after) / 2;

        sheet.getRange(sourceRow, topicIdx + 1).setValue(newTopic !== "" ? "'" + newTopic : "");
        sheet.getRange(sourceRow, orderIdx + 1).setValue(newOrder);
        SpreadsheetApp.flush();

        runBestEffortCacheSteps_("movePost 커밋 후 캐시·버전 무효화", [
            function () { clearCache_({ skipFlush: true, boardId: boardId, lobbyCounts: true }); },
            function () { bumpBoardVersion_(boardId); }
        ]);
        return JSONResponse_({ success: true, sortOrder: newOrder });
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }
}

function handleEditTopic_(data) {
    const auth = requireAdmin_(data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const oldTopic = normalizeSheetText_(data && data.oldTopicName);
    const newTopic = normalizeSheetText_(data && data.newTopicName);
    const currentBoardId = String((data && data.boardId) || "").trim();

    const lockRes = withScriptLock_(function () {
        const tSheet = getSheet_("Topics");
        const pSheet = contentSheet_("Posts", currentBoardId);

        const tValues = tSheet.getDataRange().getValues();
        const tHeaders = tValues[0] || [];
        const tTopicIndex = tHeaders.indexOf("Topic_Name");
        const tBoardIndex = tHeaders.indexOf("Board_ID");
        const tStatusIndex = tHeaders.indexOf("Status");

        for (let i = 1; i < tValues.length; i++) {
            if (tStatusIndex !== -1 && isRowDeleted_(tValues[i][tStatusIndex])) continue;
            if (normalizeSheetText_(tValues[i][tTopicIndex]) === oldTopic &&
                String(tValues[i][tBoardIndex]).trim() === currentBoardId) {
                tSheet.getRange(i + 1, tTopicIndex + 1).setValue("'" + newTopic);
                break;
            }
        }

        const pValues = pSheet.getDataRange().getValues();
        const pHeaders = pValues[0] || [];
        const pTopicIndex = pHeaders.indexOf("Topic");
        const pBoardIndex = pHeaders.indexOf("Board_ID");
        const pStatusIndex = pHeaders.indexOf("Status");

        for (let i = 1; i < pValues.length; i++) {
            if (pStatusIndex !== -1 && isRowDeleted_(pValues[i][pStatusIndex])) continue;
            if (normalizeSheetText_(pValues[i][pTopicIndex]) === oldTopic &&
                String(pValues[i][pBoardIndex]).trim() === currentBoardId) {
                pSheet.getRange(i + 1, pTopicIndex + 1).setValue("'" + newTopic);
            }
        }

        SpreadsheetApp.flush();
        runBestEffortCacheSteps_("editTopic 커밋 후 캐시·버전 무효화", [
            function () { invalidateTopicsMetaCache_(); },
            function () { clearCache_({ skipFlush: true, boardId: currentBoardId, lobbyCounts: true }); },
            function () { bumpBoardVersion_(currentBoardId); }
        ]);
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    return JSONResponse_({ success: true });
}

function handleReorderTopics_(data) {
    const auth = requireAdmin_(data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const currentBoardId = String((data && data.boardId) || "").trim();
    const lockRes = withScriptLock_(function () {
        const sheet = getSheet_("Topics");
        const values = sheet.getDataRange().getValues();
        if (values.length <= 1) return null;

        const headers = values[0];
        const topicsData = values.slice(1);
        const newOrder = Array.isArray(data.newOrder) ? data.newOrder : [];

        const boardIndex = headers.indexOf("Board_ID");
        const topicIndex = headers.indexOf("Topic_Name");
        const statusIndex = headers.indexOf("Status");

        const currentBoardTopics = [];
        const otherBoardTopics = [];

        topicsData.forEach(row => {
            const isDeleted = statusIndex !== -1 && isRowDeleted_(row[statusIndex]);
            if (!isDeleted && boardIndex > -1 && String(row[boardIndex]).trim() === currentBoardId) {
                currentBoardTopics.push(row);
            } else {
                otherBoardTopics.push(row);
            }
        });

        currentBoardTopics.sort((a, b) => {
            const nameA = normalizeSheetText_(a[topicIndex]);
            const nameB = normalizeSheetText_(b[topicIndex]);
            return newOrder.indexOf(nameA) - newOrder.indexOf(nameB);
        });

        const combined = otherBoardTopics.concat(currentBoardTopics);

        const newValues = [headers];
        combined.forEach(row => {
            const newRow = [...row];
            newRow[topicIndex] = "'" + normalizeSheetText_(row[topicIndex]);
            newValues.push(newRow);
        });

        sheet.getRange(1, 1, newValues.length, newValues[0].length).setValues(newValues);
        SpreadsheetApp.flush();
        runBestEffortCacheSteps_("reorderTopics 커밋 후 캐시·버전 무효화", [
            function () { invalidateTopicsMetaCache_(); },
            function () { clearCache_({ skipFlush: true, boardId: currentBoardId, lobbyCounts: true }); },
            function () { bumpBoardVersion_(currentBoardId); }
        ]);
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    return JSONResponse_({ success: true });
}

function getSheetDataAsObjects_(sheet) {
    if (!sheet) return [];
    const data = sheet.getDataRange().getValues();
    if (data.length <= 1) return [];

    const headers = data[0];
    return data.slice(1).map(row => {
        const obj = {};
        headers.forEach((header, index) => {
            obj[header] = row[index];
        });
        return obj;
    });
}

function JSONResponse_(data) {
    return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function handleAddBoard_(data) {
    const auth = requireAdmin_(data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const boardPassword = data.password ? String(data.password).trim() : "";
    // Board_ID는 요청 값을 무시하고 서버가 UUID 기반으로 생성한다.
    const boardId = "board_" + Utilities.getUuid();

    const lockRes = withScriptLock_(function () {
        const sheet = getSheet_("Boards");
        const headers = ensureSoftDeleteColumns_(sheet);

        const rowDataObj = {
            "Board_ID": boardId,
            "Board_Name": "'" + data.boardName,
            "Board_Password": boardPassword !== "" ? "'" + boardPassword : "",
            "Created_At": new Date().toISOString(),
            "Last_Accessed": "",
            "Is_Visible": "TRUE",
            "Status": "Active",
            "Deleted_At": "",
            "Deleted_By": "",
            "Delete_Op_ID": "",
            "Deleted_Root": ""
        };

        const newRow = headers.map(h => rowDataObj[h] !== undefined ? rowDataObj[h] : "");
        sheet.appendRow(newRow);
        SpreadsheetApp.flush();
        runBestEffortCacheSteps_("addBoard 커밋 후 캐시·버전 무효화", [
            function () { invalidateBoardsMetaCache_(); },
            function () { clearCache_(); },
            function () { bumpLobbyVersion_(); },
            function () { bumpBoardVersion_(boardId); }
        ]);
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    if (boardPassword !== "") {
        syncSecretGeneration_("BOARD_" + boardId, boardPassword);
        invalidateBoardGenCache_(boardId);
    }
    return JSONResponse_({
        success: true,
        boardId: boardId,
        hasPassword: boardPassword !== "",
        message: "새 프로젝트 방이 개설되었습니다."
    });
}

// 프로젝트(보드) 소프트 삭제 및 활성 종속 데이터 연쇄 소프트 삭제 (Board_Permissions는 유지)
function handleDeleteBoard_(data) {
    const auth = requireAdmin_(data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const targetId = String(data.boardId || "").trim();
    let deleted = false;
    let createdOpId = "";
    const shareTargets = [];
    let shareActiveRefs = null;

    // [v1.17.0] 프로젝트의 댓글도 함께 휴지통으로 가므로 댓글 줄까지 잡는다.
    const locks = acquireScriptAndCommentLocks_(WRITE_LOCK_WAIT_MS);
    if (!locks) {
        return JSONResponse_({ success: false, code: "LOCK_BUSY", message: "서버가 혼잡합니다. 잠시 후 다시 시도해 주세요." });
    }
    try {
        const bSheet = getSheet_("Boards");
        const boardEntry = findActiveRowObject_(bSheet, "Board_ID", targetId);
        const rowIndex = boardEntry ? boardEntry.rowIndex : -1;
        if (rowIndex !== -1) {
            // [v1.7.0] 프로젝트 대표 이미지(지정값이 파일 ID일 때, 올린 대표 이미지 목록)도 공유를 끌 대상
            const coverSetting = normalizeBoardCoverSetting_(boardEntry.obj.Board_Cover);
            if (coverSetting !== "auto" && coverSetting !== "none") shareTargets.push(coverSetting);
            const coverUploads = parseCoverUploadIdList_(boardEntry.obj.Board_Cover_File_IDs);
            for (let u = 0; u < coverUploads.length; u++) shareTargets.push(coverUploads[u]);

            const opId = "op_" + Utilities.getUuid();
            const deletedAt = new Date().toISOString();
            const deletedBy = "teacher_admin";
            createdOpId = opId;

            const rootSet = {};
            rootSet[rowIndex] = true;
            markRowsSoftDeleted_(bSheet, [rowIndex], {
                deletedAt: deletedAt,
                deletedBy: deletedBy,
                opId: opId,
                rootRowSet: rootSet
            });

            // 종속 데이터 연쇄 소프트 삭제: Topics, Posts, Comments (이미 Deleted인 행과 Board_Permissions는 그대로 둔다)
            const activePostIdSet = {};
            const tSheet = getSheet_("Topics");
            if (tSheet && tSheet.getLastRow() > 1) {
                const tValues = tSheet.getDataRange().getValues();
                const tHeaders = tValues[0] || [];
                const tBoardIdx = tHeaders.indexOf("Board_ID");
                const tStatusIdx = tHeaders.indexOf("Status");
                const tRows = [];
                for (let i = 1; i < tValues.length; i++) {
                    if (tStatusIdx !== -1 && isRowDeleted_(tValues[i][tStatusIdx])) continue;
                    if (tBoardIdx !== -1 && String(tValues[i][tBoardIdx]).trim() === targetId) {
                        tRows.push(i + 1);
                    }
                }
                markRowsSoftDeleted_(tSheet, tRows, { deletedAt: deletedAt, deletedBy: deletedBy, opId: opId, rootRowSet: {} });
            }

            const pSheet = contentSheet_("Posts", targetId);
            if (pSheet && pSheet.getLastRow() > 1) {
                const pValues = pSheet.getDataRange().getValues();
                const pHeaders = pValues[0] || [];
                const pBoardIdx = pHeaders.indexOf("Board_ID");
                const pIdIdx = pHeaders.indexOf("Post_ID");
                const pStatusIdx = pHeaders.indexOf("Status");
                const pFileIdx = pHeaders.indexOf("File_ID");
                const pRows = [];
                for (let i = 1; i < pValues.length; i++) {
                    if (pStatusIdx !== -1 && isRowDeleted_(pValues[i][pStatusIdx])) continue;
                    if (pBoardIdx !== -1 && String(pValues[i][pBoardIdx]).trim() === targetId) {
                        if (pIdIdx !== -1) {
                            const pid = String(pValues[i][pIdIdx]).trim();
                            if (pid) activePostIdSet[pid] = true;
                        }
                        pRows.push(i + 1);
                        if (pFileIdx !== -1) shareTargets.push(pValues[i][pFileIdx]);
                    }
                }
                markRowsSoftDeleted_(pSheet, pRows, { deletedAt: deletedAt, deletedBy: deletedBy, opId: opId, rootRowSet: {} });
            }

            const cSheet = contentSheet_("Comments", targetId);
            if (cSheet && cSheet.getLastRow() > 1) {
                const cValues = cSheet.getDataRange().getValues();
                const cHeaders = cValues[0] || [];
                const cBoardIdx = cHeaders.indexOf("Board_ID");
                const cPostIdx = cHeaders.indexOf("Post_ID");
                const cStatusIdx = cHeaders.indexOf("Status");
                const cRows = [];
                for (let i = 1; i < cValues.length; i++) {
                    if (cStatusIdx !== -1 && isRowDeleted_(cValues[i][cStatusIdx])) continue;
                    const matchBoard = cBoardIdx !== -1 && String(cValues[i][cBoardIdx]).trim() === targetId;
                    const matchPost = cPostIdx !== -1 && Boolean(activePostIdSet[String(cValues[i][cPostIdx]).trim()]);
                    if (matchBoard || matchPost) {
                        cRows.push(i + 1);
                    }
                }
                markRowsSoftDeleted_(cSheet, cRows, { deletedAt: deletedAt, deletedBy: deletedBy, opId: opId, rootRowSet: {} });
            }

            SpreadsheetApp.flush();
            runBestEffortCacheSteps_("deleteBoard 커밋 후 캐시·버전 무효화", [
                function () { invalidateBoardsMetaCache_(); },
                function () { invalidateTopicsMetaCache_(); },
                function () { invalidatePostsMetaCache_(); },
                function () { clearCache_(); },
                function () { bumpLobbyVersion_(); },
                function () { bumpBoardVersion_(targetId); }
            ]);
            deleted = true;
            // [v1.7.0] 공유를 끌 대상의 활성 참조 판정(Drive 호출은 잠금 밖에서)
            shareActiveRefs = judgeActiveRefsForShare_(shareTargets);
        }
    } finally {
        locks.release();
    }

    if (deleted) {
        syncSecretGeneration_("BOARD_" + targetId, "__DELETED__" + Utilities.getUuid());
        invalidateBoardGenCache_(targetId);
        const shareResult = unshareDriveFilesIfUnused_(shareTargets, {
            boardId: targetId,
            opId: createdOpId,
            activeRefs: shareActiveRefs
        });
        return JSONResponse_(appendDriveShareWarning_({ success: true, opId: createdOpId, message: "프로젝트가 휴지통으로 이동되었습니다." }, shareResult));
    }

    return JSONResponse_({ success: false, code: "NOT_FOUND", message: "서버에서 해당 프로젝트를 찾지 못했습니다." });
}

// 프로젝트 노출 여부 (Is_Visible) 토글 핸들러
function handleToggleBoardVisibility_(data) {
    const auth = requireAdmin_(data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const targetId = String((data && data.boardId) || "").trim();
    // [v1.24.0] scope: all(로비에 보임) / link(링크로만) / hide(숨김). 숨길 때는 '링크로만' 표시를 남겨 두어 다시 보이게 해도 로비에 갑자기 나오지 않는다.
    const scope = data.scope === undefined ? "" : String(data.scope);
    if (scope && ["all", "link", "hide"].indexOf(scope) === -1) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "공개 범위 값이 올바르지 않습니다." });
    }
    let newIsVisible = null;
    let newLinkOnly = false;
    const lockRes = withScriptLock_(function () {
        const sheet = getSheet_("Boards");
        const rowIndex = findActiveRowIndex_(sheet, "Board_ID", targetId);
        if (rowIndex === -1) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }

        if (scope === "link") ensureColumns_(sheet, BOARD_SCOPE_COLUMNS);
        const values = sheet.getDataRange().getValues();
        const headers = values[0];
        const linkOnlyIndex = headers.indexOf("Link_Only") + 1;
        const visibleIndex = headers.indexOf("Is_Visible") + 1;
        if (visibleIndex === 0) {
            return JSONResponse_({ success: false, message: "Is_Visible 컬럼이 없습니다." });
        }

        const currentVal = String(values[rowIndex - 1][visibleIndex - 1]).trim().toUpperCase();
        // [v1.9.3 UX-24] 활동 마감하기는 isVisible(true/false)을 함께 보내 '숨기기'로만 정한다(오래된 화면에서 눌러도 다시 보이지 않게).
        // 값을 보내지 않으면 예전처럼 뒤집는다.
        const newVal = scope
            ? (scope === "hide" ? "FALSE" : "TRUE")
            : typeof data.isVisible === "boolean"
            ? (data.isVisible ? "TRUE" : "FALSE")
            : (currentVal === "FALSE" ? "TRUE" : "FALSE");
        newLinkOnly = linkOnlyIndex > 0 && normalizeSheetText_(values[rowIndex - 1][linkOnlyIndex - 1]).toUpperCase() === "TRUE";
        // 로비에서 빼는 표시를 먼저 쓰고 보이게 해, 중간에 멈춰도 로비에 잘못 나오지 않게 한다.
        if ((scope === "all" || scope === "link") && linkOnlyIndex > 0) {
            newLinkOnly = scope === "link";
            sheet.getRange(rowIndex, linkOnlyIndex).setValue(newLinkOnly ? "TRUE" : "FALSE");
        }
        sheet.getRange(rowIndex, visibleIndex).setValue(newVal);
        SpreadsheetApp.flush();
        invalidateBoardsMetaCache_();
        clearCache_();
        bumpLobbyVersion_();
        bumpBoardVersion_(targetId);
        newIsVisible = newVal === "TRUE";
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    return JSONResponse_({ success: true, isVisible: newIsVisible, linkOnly: newLinkOnly });
}

/**
 * [v1.24.0] 공유 창에서 입장 암호만 정하기·바꾸기·없애기(교사 전용). 이름·테마 등 다른 값은 건드리지 않는다.
 */
function handleUpdateBoardPassword_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }
    const boardId = String((data && data.boardId) || "").trim();
    const clearPassword = data.clearPassword === true;
    const newPassword = clearPassword ? "" : normalizeSheetText_(data.password);
    if (!clearPassword && !newPassword) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "새 암호를 적어 주세요." });
    }
    let changed = false;
    const lockRes = withScriptLock_(function () {
        const sheet = getSheet_("Boards");
        const rowIndex = findActiveRowIndex_(sheet, "Board_ID", boardId);
        if (rowIndex === -1) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }
        const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
        const cell = sheet.getRange(rowIndex, headers.indexOf("Board_Password") + 1);
        if (normalizeSheetText_(cell.getValue()) === newPassword) return null;
        cell.setValue(newPassword === "" ? "" : "'" + newPassword);
        SpreadsheetApp.flush();
        changed = true;
        runBestEffortCacheSteps_("updateBoardPassword 커밋 후 캐시·버전 무효화", [
            function () { invalidateBoardsMetaCache_(); },
            function () { clearCache_({ skipFlush: true }); },
            function () { bumpLobbyVersion_(); },
            function () { bumpBoardVersion_(boardId); }
        ]);
        return null;
    });
    if (lockRes) return lockRes;
    if (changed) {
        syncSecretGeneration_("BOARD_" + boardId, newPassword);
        invalidateBoardGenCache_(boardId);
    }
    return JSONResponse_({ success: true, hasPassword: newPassword !== "" });
}

// 캔버스 입장 시 '마지막 접속 시간' 업데이트 (버전 변경 없음)
function handleTouchBoard_(data) {
    // [보안·성능] 접속 기록은 이 보드를 볼 수 있는 세션만 남긴다(손님 포함, 숨김·암호 보드는 권한 필요).
    const sess = readSession_(data && data.session);
    if (!sess) {
        return JSONResponse_({ success: false, code: "SESSION_EXPIRED", message: "세션이 만료되었습니다." });
    }
    const boardIdText = String((data && data.boardId) || "").trim();
    const meta = readBoardsMeta_().filter(function (b) { return String(b.Board_ID || "").trim() === boardIdText; })[0];
    if (!meta) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }
    const isAdminSession = Boolean(sess.identity && sess.identity.kind === "admin");
    if (!isAdminSession) {
        if (String(meta.Is_Visible || "").trim().toUpperCase() === "FALSE") {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }
        if (normalizeSheetText_(meta.Board_Password) !== "" && !hasValidBoardGrant_(sess, boardIdText, meta.Board_Password)) {
            return JSONResponse_({ success: false, code: "LOCKED", message: "암호가 필요한 프로젝트입니다." });
        }
    }
    // [v1.18.0] 30명이 한꺼번에 들어오면 같은 칸에 30번 쓰던 것을, 프로젝트마다 5분에 한 번만 쓴다(로비 '최근' 정렬에는 충분).
    const touchKey = "TOUCH_BOARD_" + boardIdText;
    const touchCache = CacheService.getScriptCache();
    try {
        if (touchCache.get(touchKey)) return JSONResponse_({ success: true, throttled: true });
    } catch (e) {}
    try { touchCache.put(touchKey, "1", TOUCH_BOARD_THROTTLE_SEC); } catch (e) {}
    const sheet = getSheet_("Boards");
    const rowIndex = findActiveRowIndex_(sheet, "Board_ID", data.boardId);
    if (rowIndex !== -1) {
        const values = [sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]];
        const lastAccessIndex = values[0].indexOf("Last_Accessed") + 1;
        if (lastAccessIndex === 0) return JSONResponse_({ success: false, message: "Last_Accessed 컬럼이 없습니다." });
        
        if (!rowStillMatches_(sheet, "Board_ID", rowIndex, data.boardId)) {
            return JSONResponse_({ success: false, message: "보드 위치가 바뀌어 접속 기록을 건너뛰었습니다." });
        }
        sheet.getRange(rowIndex, lastAccessIndex).setValue(new Date().toISOString());
        return JSONResponse_({ success: true });
    }
    return JSONResponse_({ success: false });
}

/**
 * shortenUrl 대상 URL이 이 웹앱 주소(ScriptApp.getService().getUrl() 또는 Settings.Web_App_URL)로 시작하는지 검증한다.
 */
function isAllowedShortenUrl_(longUrl) {
    const target = String(longUrl || "").trim();
    if (!target || !/^https?:\/\//i.test(target)) return false;

    const prefixes = [];
    try {
        const serviceUrl = ScriptApp.getService().getUrl();
        if (serviceUrl && String(serviceUrl).trim()) {
            prefixes.push(String(serviceUrl).trim());
        }
    } catch (e) {}

    const authState = getSettingsWithAuthState_();
    const configuredUrl = normalizeSheetText_(authState && authState.settings && authState.settings.Web_App_URL);
    if (configuredUrl) {
        prefixes.push(configuredUrl);
    }

    for (let i = 0; i < prefixes.length; i++) {
        const prefix = prefixes[i];
        if (target === prefix) return true;
        if (prefix.endsWith("/")) {
            if (target.indexOf(prefix) === 0) return true;
        } else {
            if (target.indexOf(prefix + "?") === 0 ||
                target.indexOf(prefix + "#") === 0 ||
                target.indexOf(prefix + "/") === 0) {
                return true;
            }
        }
    }
    return false;
}

function decodeParamComponentMax3_(str) {
    let cur = String(str || "");
    for (let i = 0; i < 3; i++) {
        try {
            const next = decodeURIComponent(cur);
            if (next === cur) break;
            cur = next;
        } catch (e) {
            return null;
        }
    }
    return cur;
}

function isAllowedShortenViewUrl_(longUrl) {
    const target = String(longUrl || "").trim();
    if (!target || !isAllowedShortenUrl_(target)) return false;
    // 해시 조각(#) 포함 주소는 허용하지 않는다.
    if (target.indexOf("#") !== -1) return false;
    const qIdx = target.indexOf("?");
    if (qIdx === -1) return false;
    const queryStr = target.substring(qIdx + 1);
    // 추가 '?'가 있거나 빈 쿼리는 허용하지 않는다.
    if (!queryStr || queryStr.indexOf("?") !== -1) return false;
    const parts = queryStr.split("&");
    let boardIdCount = 0;
    for (let i = 0; i < parts.length; i++) {
        const pair = parts[i];
        if (!pair) return false;
        const eqIdx = pair.indexOf("=");
        if (eqIdx === -1) return false;
        const rawKey = pair.substring(0, eqIdx);
        const rawVal = pair.substring(eqIdx + 1);
        const decodedKey = decodeParamComponentMax3_(rawKey);
        const decodedVal = decodeParamComponentMax3_(rawVal);
        if (decodedKey === null || decodedVal === null) return false;
        const keyLower = decodedKey.trim().toLowerCase();
        if (keyLower !== "boardid") return false;
        const cleanVal = decodedVal.trim();
        if (!/^[A-Za-z0-9_-]{1,100}$/.test(cleanVal)) return false;
        boardIdCount++;
    }
    return boardIdCount === 1;
}

// 무료 API(is.gd)를 활용한 공유 URL 단축 기능 (관리자 전용 + 현재 웹앱 주소의 boardId 단일 보기 링크만 허용)
function handleShortenUrl_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const longUrl = String((data && data.longUrl) || "").trim();
    if (!isAllowedShortenViewUrl_(longUrl)) {
        return JSONResponse_({
            success: false,
            code: "FORBIDDEN",
            message: "프로젝트 보기 주소(boardId만 포함)만 단축할 수 있습니다."
        });
    }

    try {
        const response = UrlFetchApp.fetch("https://is.gd/create.php?format=json&url=" + encodeURIComponent(longUrl), { muteHttpExceptions: true });
        const resData = JSON.parse(response.getContentText());
        return JSONResponse_({ success: true, shortUrl: resData.shorturl || longUrl });
    } catch (e) {
        return JSONResponse_({ success: false, shortUrl: longUrl }); // 실패 시 원본 주소 반환
    }
}

// 환경설정 읽어오기
function getAppSettings_() {
    const sheet = getSheet_("Settings");
    if (!sheet) return {};
    const values = sheet.getDataRange().getValues();
    const settings = {};
    for (let i = 1; i < values.length; i++) { // 첫 줄(헤더) 제외
        const key = String(values[i][0]).trim();
        if (!key) continue; // 빈 키 무시
        // 중복 키가 있을 경우 첫 번째 값만 사용
        if (settings[key] === undefined) {
            settings[key] = values[i][1];
        }
    }
    return settings;
}

/**
 * 민감 정보를 제외한 안전한 환경설정을 반환합니다. (클라이언트 보안 강화)
 */
function getSafeSettings_() {
    const rawSettings = getAppSettings_();
    return buildSafeSettingsFromRaw_(rawSettings);
}

// 쓰기 권한·접근에 영향을 주는 설정 키(소문자). 이 값이 바뀌면 보드 캐시도 함께 새로 고친다.
const BOARD_AFFECTING_SETTING_KEYS_ = ["is_global_frozen", "allow_student_signup", "default_permission_level", "admin_password", "view_password"];

function handleUpdateSettings_(data) {
    const auth = requireAdmin_(data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const incomingSettings = (data && data.settings && typeof data.settings === "object") ? data.settings : {};
    for (let k in incomingSettings) {
        if (String(k).toLowerCase() === "lobby_layout") {
            const layoutCheck = validateLobbyLayoutInput_(incomingSettings[k]);
            if (!layoutCheck.ok) {
                return JSONResponse_({ success: false, code: layoutCheck.code, message: layoutCheck.message });
            }
        }
        const lowerIncoming = String(k).toLowerCase();
        if (lowerIncoming === "app_title" || lowerIncoming === "app_subtitle") {
            const textCheck = validateLobbyHeaderTextInput_(incomingSettings[k], lowerIncoming === "app_title" ? "title" : "subtitle");
            if (!textCheck.ok) {
                return JSONResponse_({ success: false, code: textCheck.code, message: textCheck.message });
            }
        }
    }

    let adminPasswordChanged = false;
    let newAdminPasswordVal = null;
    let settingsChanged = false;
    let boardAffectingChanged = false;
    let viewPasswordChanged = false;
    let newViewPasswordVal = null;

    // 1단계: 시트 갱신만 스크립트 잠금 안에서 수행 (syncSecretGeneration과의 중첩 잠금 제거)
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(WRITE_LOCK_WAIT_MS)) {
        return JSONResponse_({ success: false, code: "LOCK_BUSY", message: "서버가 혼잡합니다. 잠시 후 다시 시도해 주세요." });
    }
    try {
        const sheet = getSheet_("Settings");
        const values = sheet.getDataRange().getValues();
        const newSettings = Object.assign({}, data.settings || {}); // { App_Title: "...", Admin_Password: "...", Is_Global_Frozen: "...", Default_Permission_Level: "..." }

        // [v1.22.1] 전체 보기 암호 없애기. 빈 값은 '그대로 두기'라서 따로 받은 표시가 있을 때만 지운다.
        const clearViewPassword = data.clearViewPassword === true;
        if (clearViewPassword) newSettings.View_Password = "";

        // 이미 업데이트된 키를 추적하여 첫 번째 occurrence만 업데이트 (중복 키 방지)
        const updatedKeys = {};
        for (let i = 1; i < values.length; i++) {
            const key = String(values[i][0]).trim();
            if (!key) continue;

            // 대소문자 무시 매칭 및 표준 키로 변환
            let matchedKey = null;
            for (let k in newSettings) {
                if (k.toLowerCase() === key.toLowerCase()) {
                    matchedKey = k;
                    break;
                }
            }

            if (matchedKey && !updatedKeys[matchedKey]) {
                const lowerKey = matchedKey.toLowerCase();
                if (lowerKey === "admin_password" || lowerKey === "view_password") {
                    const trimmedPw = normalizeSheetText_(newSettings[matchedKey]);
                    // 값이 비어 있지 않을 때만 셀에 쓴다 (빈 값이면 기존 암호 유지)
                    if (trimmedPw !== "" || (clearViewPassword && lowerKey === "view_password")) {
                        const oldVal = normalizeSheetText_(values[i][1]);
                        const canonicalKey = lowerKey === "admin_password" ? "Admin_Password" : "View_Password";
                        // [성능] 키 이름과 값이 이미 같으면 셀을 다시 쓰지 않는다(행 위치는 그대로).
                        if (String(values[i][0]).trim() !== canonicalKey) {
                            sheet.getRange(i + 1, 1).setValue(canonicalKey);
                            settingsChanged = true;
                        }
                        if (oldVal !== trimmedPw) {
                            sheet.getRange(i + 1, 2).setValue(trimmedPw === "" ? "" : "'" + trimmedPw);
                            settingsChanged = true;
                            boardAffectingChanged = true;
                        }
                        if (lowerKey === "admin_password" && oldVal !== trimmedPw) {
                            adminPasswordChanged = true;
                            newAdminPasswordVal = trimmedPw;
                        } else if (lowerKey === "view_password" && oldVal !== trimmedPw) {
                            viewPasswordChanged = true;
                            newViewPasswordVal = trimmedPw;
                        }
                    }
                    updatedKeys[matchedKey] = true;
                } else {
                    let val = newSettings[matchedKey];
                    let targetKey = matchedKey;
                    if (lowerKey === "default_permission_level") {
                        targetKey = "Default_Permission_Level";
                        val = normalizePermissionLevel_(val, "Editor");
                    } else if (lowerKey === "lobby_layout") {
                        targetKey = "Lobby_Layout";
                        val = normalizeLobbyLayout_(val);
                    } else if (lowerKey === "app_title") {
                        targetKey = "App_Title";
                        val = normalizeLobbyHeaderText_(val);
                    } else if (lowerKey === "app_subtitle") {
                        targetKey = "App_Subtitle";
                        val = normalizeLobbyHeaderText_(val);
                    }
                    // [성능] 이미 같은 값이면 셀을 다시 쓰지 않는다.
                    const sameKey = String(values[i][0]).trim() === targetKey;
                    const sameValue = normalizeSheetText_(values[i][1]) === normalizeSheetText_(val);
                    if (!sameKey || !sameValue) {
                        if (typeof val === 'string') {
                            val = "'" + val; // force text format to prevent auto date/time parsing (e.g. "5-1")
                        }
                        if (!sameKey) sheet.getRange(i + 1, 1).setValue(targetKey); // 키 이름 표준화 (예: app_title -> App_Title)
                        if (!sameValue) sheet.getRange(i + 1, 2).setValue(val); // B열(Value) 업데이트
                        settingsChanged = true;
                        if (BOARD_AFFECTING_SETTING_KEYS_.indexOf(lowerKey) !== -1) boardAffectingChanged = true;
                    }
                    updatedKeys[matchedKey] = true;
                }
            } else if (matchedKey && updatedKeys[matchedKey]) {
                // 이미 업데이트된 키의 중복 행은 값을 지워서 사실상 비활성화 (checkAndInitSchema에서 완벽히 행 삭제됨)
                sheet.getRange(i + 1, 1).setValue("");
                sheet.getRange(i + 1, 2).setValue("");
            }
        }

        // 아직 시트에 행이 없는 표준 설정 키(예: Default_Permission_Level)는 새로 추가한다.
        const appendableMap = {
            "app_title": "App_Title",
            "app_subtitle": "App_Subtitle",
            "allow_student_signup": "Allow_Student_Signup",
            "allow_self_register": "Allow_Self_Register",
            "student_lobby": "Student_Lobby",
            "default_permission_level": "Default_Permission_Level",
            "trash_retention_days": "Trash_Retention_Days",
            "upload_progress_mode": "Upload_Progress_Mode",
            "masonry_layout_mode": "Masonry_Layout_Mode",
            "lobby_layout": "Lobby_Layout",
            "is_global_frozen": "Is_Global_Frozen",
            "web_app_url": "Web_App_URL",
            "test_deployment_url": "Test_Deployment_URL"
        };
        for (let k in newSettings) {
            if (updatedKeys[k]) continue;
            const lowerKey = k.toLowerCase();
            if (!appendableMap[lowerKey]) continue;
            let val = newSettings[k];
            if (lowerKey === "default_permission_level") {
                val = normalizePermissionLevel_(val, "Editor");
            } else if (lowerKey === "lobby_layout") {
                val = normalizeLobbyLayout_(val);
            } else if (lowerKey === "app_title" || lowerKey === "app_subtitle") {
                val = normalizeLobbyHeaderText_(val);
            }
            if (typeof val === "string") {
                val = "'" + val;
            }
            sheet.appendRow([appendableMap[lowerKey], val]);
            updatedKeys[k] = true;
            settingsChanged = true;
            if (BOARD_AFFECTING_SETTING_KEYS_.indexOf(lowerKey) !== -1) boardAffectingChanged = true;
        }

        if (settingsChanged) {
            SpreadsheetApp.flush();
            invalidateSettingsCache_();
            // 보드 콘텐츠 캐시는 원본만 담고 권한 판단은 매 요청 새로 하므로,
            // 쓰기 권한에 영향을 주는 설정이 바뀐 경우에만 보드 캐시 세대를 바꾼다(안전 여유).
            if (boardAffectingChanged) clearCache_();
            bumpLobbyVersion_();
        }
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }

    // 2단계: 잠금 해제 후 세대 동기화 (중첩 잠금 방지)
    if (adminPasswordChanged) {
        syncSecretGeneration_("ADMIN", newAdminPasswordVal);
    }
    if (viewPasswordChanged) {
        syncSecretGeneration_("VIEW", newViewPasswordVal);
    }

    if (adminPasswordChanged) {
        return JSONResponse_({
            success: true,
            relogin: true,
            message: "환경 설정이 저장되었습니다. 관리자 비밀번호가 변경되어 다시 로그인해 주세요."
        });
    }
    return JSONResponse_({ success: true, message: "환경 설정이 저장되었습니다." });
}

// 로비에서 입력한 암호가 시트의 암호와 맞는지 검사하는 함수
function resolveAdminRateLimitKey_(rawGuestToken) {
  const raw = String(rawGuestToken || "").trim();
  if (raw && raw.indexOf(".") !== -1) {
    const resolved = resolveGuestToken_(raw);
    if (resolved && resolved.guestToken === raw && resolved.guestId) {
      return "RL_ADMIN_" + resolved.guestId;
    }
  }
  return "RL_ADMIN_ANON";
}

/**
 * [v1.22.1] 교사로 로그인한 적이 있는 기기 표. 손님 번호와 교사 암호 세대를 묶어 서명하므로
 * 다른 기기로 옮기거나 지어낼 수 없고, 교사 암호를 바꾸면 모두 무효가 된다.
 */
function signTeacherDevice_(rlKey, adminGen) {
  return computeHmacSha256Hex_("teacher_device|" + rlKey + "|" + adminGen, getAuthSecret_()).substring(0, 32);
}

function isTeacherDevice_(rlKey, rawDevice, savedPassword) {
  const device = String(rawDevice || "").trim();
  if (device.length !== 32 || rlKey === "RL_ADMIN_ANON") return false;
  return constantTimeEquals_(device, signTeacherDevice_(rlKey, syncSecretGeneration_("ADMIN", savedPassword)));
}

function handleVerifyAdmin_(data) {
  const rlKey = resolveAdminRateLimitKey_(data && data.guestToken);
  const rl = checkRateLimit_(rlKey, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_SEC);
  if (!rl.allowed) {
    return JSONResponse_({
      success: false,
      code: "RATE_LIMITED",
      retryAfterSec: rl.retryAfterSec,
      message: "로그인 시도가 너무 많습니다. 잠시 후 다시 시도해 주세요."
    });
  }

  const settings = getAppSettings_();
  
  // 시트에서 가져온 암호와 사용자가 입력한 암호 (양쪽 공백 제거 및 문자열로 통일)
  const savedPassword = normalizeSheetText_(settings.Admin_Password);
  const inputPassword = String((data && data.password) || "").trim();

  // 방어 로직: 구글 시트 Settings 탭에 암호가 아예 안 적혀있는 경우
  if (savedPassword === "") {
    return JSONResponse_({ 
      success: false, 
      code: "ADMIN_PASSWORD_NOT_SET",
      message: "시트의 Settings > Admin_Password 셀에 비밀번호를 입력하세요." 
    });
  }

  // [v1.22.1] 기기별 제한에 더해 전체 상한도 본다. 교사 기기는 빼서, 학생이 일부러 틀려도 선생님이 막히지 않는다.
  const teacherDevice = isTeacherDevice_(rlKey, data && data.teacherDevice, savedPassword);
  if (!teacherDevice) {
    const shared = checkRateLimit_(RATE_LIMIT_ADMIN_SHARED_KEY, RATE_LIMIT_ADMIN_SHARED_MAX, RATE_LIMIT_WINDOW_SEC);
    if (!shared.allowed) {
      return JSONResponse_({
        success: false,
        code: "RATE_LIMITED",
        retryAfterSec: shared.retryAfterSec,
        limitScope: "shared",
        message: "교사 암호를 여러 번 틀려 잠시 막아 두었어요. 조금 뒤에 다시 하거나, 전에 교사로 로그인한 기기에서 로그인해 주세요."
      });
    }
  }

  // 암호 일치 여부 확인
  if (inputPassword !== "" && constantTimeEquals_(savedPassword, inputPassword)) {
    clearRateLimit_(rlKey);
    const adminGen = syncSecretGeneration_("ADMIN", savedPassword);
    invalidateSettingsCache_();
    const identity = { kind: "admin", userId: "teacher_admin" };
    const rotated = rotateSession_(data && data.session, identity, { admin: { gen: adminGen } });
    const okResponse = { success: true, session: rotated.token, identity: identity };
    if (rlKey !== "RL_ADMIN_ANON") okResponse.teacherDevice = signTeacherDevice_(rlKey, adminGen);
    return JSONResponse_(okResponse);
  } else {
    recordRateLimitFailure_(rlKey, RATE_LIMIT_WINDOW_SEC);
    if (!teacherDevice) recordRateLimitFailure_(RATE_LIMIT_ADMIN_SHARED_KEY, RATE_LIMIT_WINDOW_SEC);
    return JSONResponse_({
      success: false,
      code: "INVALID_CREDENTIALS",
      message: "암호가 틀렸습니다. 다시 확인해 주세요."
    });
  }
}

/**
 * HTML 템플릿 파일의 내용을 인클루드합니다.
 */
/**
 * HTML 템플릿 파일의 내용을 인클루드합니다.
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * [2026-09-14] 스키마 정리를 버전이 바뀌었을 때만 1회 실행한다.
 *
 * 기존에는 모든 요청이 checkAndInitSchema_()를 호출했고, 그 안에서
 * Settings 시트를 clearContents() 후 재작성했다. 그래서 비어 있는 찰나에
 * 다른 요청이 설정을 읽으면 관리자 암호가 빈 값으로 보이는 현상이 있었다.
 */
function ensureSchema_() {
    // [2026-11-26] CacheService 1차 확인으로 매 요청 PropertiesService 호출 제거
    const cache = CacheService.getScriptCache();
    const schemaCacheKey = "SCHEMA_OK_" + SCHEMA_VERSION;
    if (cache.get(schemaCacheKey) === "1") return;

    const props = PropertiesService.getScriptProperties();
    if (props.getProperty("SCHEMA_VERSION") === SCHEMA_VERSION) {
        try { cache.put(schemaCacheKey, "1", SESSION_TTL_SEC); } catch (e) {}
        return;
    }

    // [v1.17.0] 댓글 시트에 칸을 더할 수 있으므로 댓글 줄까지 잡는다.
    // 다른 실행이 이미 정리 중이면 그쪽에 맡기고 그냥 진행한다.
    const locks = acquireScriptAndCommentLocks_(30000);
    if (!locks) return;

    try {
        // 잠금을 기다리는 동안 다른 실행이 끝냈을 수 있으므로 다시 확인
        if (props.getProperty("SCHEMA_VERSION") === SCHEMA_VERSION) {
            try { cache.put(schemaCacheKey, "1", SESSION_TTL_SEC); } catch (e) {}
            return;
        }
        checkAndInitSchema_();
        props.setProperty("SCHEMA_VERSION", SCHEMA_VERSION);
        try { cache.put(schemaCacheKey, "1", SESSION_TTL_SEC); } catch (e) {}
    } catch (err) {
        // 실패하면 버전을 기록하지 않는다. 다음 요청에서 다시 시도한다.
        console.error("스키마 초기화 에러: ", err);
    } finally {
        locks.release();
    }
}

/**
 * 스프레드시트 구조를 검사하여 필수 시트 및 컬럼이 없을 시 자동 생성/마이그레이션합니다.
 */
function checkAndInitSchema_() {
    const ss = getSpreadsheet_();
    
    // 1. Settings 시트 검사 및 기본 설정 추가 (기존 행·수식·추가 행·C열 이후 메모 보존)
    let settingsSheet = ss.getSheetByName("Settings");
    if (!settingsSheet) {
        settingsSheet = ss.insertSheet("Settings");
    }

    // [2026-11-26] 초기 설정에서 1111 기본값 자동 기입 제거 (이미 운영 중인 시트는 유지)
    // 기존 행 번호(B4=Admin_Password, B5=View_Password) 유지를 위해 신규 표준 키는 끝에 추가한다.
    const standardDefaults = [
        ["App_Title", "모아폴리오"],
        ["Allow_Student_Signup", "FALSE"],
        ["Admin_Password", ""],
        ["View_Password", ""],
        ["Upload_Progress_Mode", "BOTTOM_RIGHT"],
        ["Masonry_Layout_Mode", "MASONRY"],
        ["Web_App_URL", ""],
        ["Is_Global_Frozen", "FALSE"],
        ["Default_Permission_Level", "Editor"],
        ["Trash_Retention_Days", "30"],
        ["Lobby_Layout", "band"],
        ["App_Subtitle", ""]
    ];

    const lastSettingsRow = settingsSheet.getLastRow();
    const settingsValues = lastSettingsRow > 0 ? settingsSheet.getDataRange().getValues() : [];
    let hasAnyKeyRow = false;
    for (let i = 1; i < settingsValues.length; i++) {
        if (String(settingsValues[i][0] || "").trim() !== "") {
            hasAnyKeyRow = true;
            break;
        }
    }
    const headerColA = settingsValues.length > 0 ? String(settingsValues[0][0] || "").trim().toLowerCase() : "";
    const headerColB = settingsValues.length > 0 && settingsValues[0].length > 1 ? String(settingsValues[0][1] || "").trim().toLowerCase() : "";
    const headerBroken = headerColA !== "key" || headerColB !== "value";

    if (lastSettingsRow === 0 || (!hasAnyKeyRow && headerBroken)) {
        // 시트가 완전히 비었거나 데이터 행 없이 머리글만 깨진 경우에만 전체 초기화
        const initRows = [["Key", "Value"]];
        for (let i = 0; i < standardDefaults.length; i++) {
            initRows.push([standardDefaults[i][0], "'" + standardDefaults[i][1]]);
        }
        if (lastSettingsRow > 0) {
            settingsSheet.clearContents();
        }
        settingsSheet.getRange(1, 1, initRows.length, 2).setValues(initRows);
    } else {
        // 기존 시트는 clearContents() 없이 보존하고, 누락된 표준 키만 마지막 행 뒤에 추가한다.
        if (headerBroken) {
            settingsSheet.getRange(1, 1, 1, 2).setValues([["Key", "Value"]]);
        }
        const existingKeys = {};
        const keyRowMap = {};
        for (let i = 1; i < settingsValues.length; i++) {
            const rawKey = String(settingsValues[i][0] || "").trim();
            if (!rawKey) continue;
            const lowerKey = rawKey.toLowerCase();
            if (!existingKeys[lowerKey]) {
                existingKeys[lowerKey] = true;
                keyRowMap[lowerKey] = i + 1;
            }
        }

        // 꼭 정규화가 필요한 기존 행이 비어 있거나 미허용 값이면(수식 셀 제외) 해당 B열 셀만 보정
        const normalizeRules = [
            { key: "default_permission_level", normalize: function (v) { return normalizePermissionLevel_(v, "Editor"); } },
            { key: "trash_retention_days", normalize: function (v) { return normalizeSheetText_(v) === "" ? "30" : null; } },
            { key: "lobby_layout", normalize: function (v) { return normalizeLobbyLayout_(v); } }
        ];
        for (let n = 0; n < normalizeRules.length; n++) {
            const rowNum = keyRowMap[normalizeRules[n].key];
            if (!rowNum) continue;
            const cell = settingsSheet.getRange(rowNum, 2);
            const formula = typeof cell.getFormula === "function" ? String(cell.getFormula() || "").trim() : "";
            if (formula) continue;
            const rawVal = settingsValues[rowNum - 1][1];
            const curText = normalizeSheetText_(rawVal);
            const nextVal = normalizeRules[n].normalize(rawVal);
            if (nextVal !== null && curText !== nextVal) {
                cell.setValue("'" + nextVal);
            }
        }

        const missingRows = [];
        for (let i = 0; i < standardDefaults.length; i++) {
            if (!existingKeys[standardDefaults[i][0].toLowerCase()]) {
                missingRows.push([standardDefaults[i][0], "'" + standardDefaults[i][1]]);
            }
        }
        if (missingRows.length > 0) {
            const startRow = settingsSheet.getLastRow() + 1;
            settingsSheet.getRange(startRow, 1, missingRows.length, 2).setValues(missingRows);
        }
    }

    // 2. 필수 데이터 시트 생성 및 빈 탭 머리글 초기화 (이미 데이터·수식이 있는 탭은 보존)
    ensureSheetWithHeaders_(ss, "Users", USERS_BASE_HEADERS);
    ensureSheetWithHeaders_(ss, "Board_Permissions", BOARD_PERMS_BASE_HEADERS);
    const boardsInit = ensureSheetWithHeaders_(ss, "Boards", BOARDS_BASE_HEADERS);
    const topicsInit = ensureSheetWithHeaders_(ss, "Topics", TOPICS_BASE_HEADERS);
    const postsInit = ensureSheetWithHeaders_(ss, contentSheetName_("Posts", CONTENT_ALL_BOARDS_), POSTS_BASE_HEADERS);
    const commentsInit = ensureSheetWithHeaders_(ss, contentSheetName_("Comments", CONTENT_ALL_BOARDS_), COMMENTS_BASE_HEADERS);

    const boardsSheet = boardsInit.skipColumnMigration ? null : boardsInit.sheet;
    const topicsSheet = topicsInit.skipColumnMigration ? null : topicsInit.sheet;
    const postsSheet = postsInit.skipColumnMigration ? null : postsInit.sheet;
    const commentsSheet = commentsInit.skipColumnMigration ? null : commentsInit.sheet;

    // 4. Posts 시트 컬럼 마이그레이션 (Author_ID, Author_Name)
    if (postsSheet) {
        const headers = postsSheet.getRange(1, 1, 1, postsSheet.getLastColumn()).getValues()[0];
        let authorIdIdx = headers.indexOf("Author_ID");
        let authorNameIdx = headers.indexOf("Author_Name");

        if (authorIdIdx === -1) {
            postsSheet.getRange(1, headers.length + 1).setValue("Author_ID");
            authorIdIdx = headers.length;
            headers.push("Author_ID");
            // 기존 데이터 채우기
            const lastRow = postsSheet.getLastRow();
            if (lastRow > 1) {
                const range = postsSheet.getRange(2, authorIdIdx + 1, lastRow - 1, 1);
                const values = [];
                for (let i = 0; i < lastRow - 1; i++) values.push(["system"]);
                range.setValues(values);
            }
        }
        if (authorNameIdx === -1) {
            postsSheet.getRange(1, headers.length + 1).setValue("Author_Name");
            authorNameIdx = headers.length;
            headers.push("Author_Name");
            // 기존 데이터 채우기
            const lastRow = postsSheet.getLastRow();
            if (lastRow > 1) {
                const nameIdx = headers.indexOf("Name");
                const oldValues = postsSheet.getDataRange().getValues();
                const range = postsSheet.getRange(2, authorNameIdx + 1, lastRow - 1, 1);
                const values = [];
                for (let i = 1; i < oldValues.length; i++) {
                    const originalName = nameIdx !== -1 ? oldValues[i][nameIdx] : "시스템";
                    values.push([originalName]);
                }
                range.setValues(values);
            }
        }

        // [2026-09-14] Sort_Order 컬럼 추가.
        // 순서를 시트의 줄 위치로 관리하면 이동할 때마다 시트 전체를 다시 써야 하고,
        // 그 사이 다른 사용자의 작업이 덮어써진다. 숫자 한 칸으로 바꾼다.
        // 마이그레이션은 현재 줄 순서를 그대로 보존한다(지금까지 저장된 배치 순서).
        let sortOrderIdx = headers.indexOf("Sort_Order");
        if (sortOrderIdx === -1) {
            postsSheet.getRange(1, headers.length + 1).setValue("Sort_Order");
            sortOrderIdx = headers.length;
            headers.push("Sort_Order");
            const lastRow = postsSheet.getLastRow();
            if (lastRow > 1) {
                const values = [];
                for (let i = 0; i < lastRow - 1; i++) {
                    values.push([(i + 1) * 1000000]);
                }
                postsSheet.getRange(2, sortOrderIdx + 1, lastRow - 1, 1).setValues(values);
            }
        }
    }

    // 5. Comments 시트 컬럼 마이그레이션 (Author_ID)
    if (commentsSheet) {
        const headers = commentsSheet.getRange(1, 1, 1, commentsSheet.getLastColumn()).getValues()[0];
        let authorIdIdx = headers.indexOf("Author_ID");

        if (authorIdIdx === -1) {
            commentsSheet.getRange(1, headers.length + 1).setValue("Author_ID");
            authorIdIdx = headers.length;
            headers.push("Author_ID");
            const lastRow = commentsSheet.getLastRow();
            if (lastRow > 1) {
                const range = commentsSheet.getRange(2, authorIdIdx + 1, lastRow - 1, 1);
                const values = [];
                for (let i = 0; i < lastRow - 1; i++) values.push(["system"]);
                range.setValues(values);
            }
        }
    }

    // 6. Boards 시트 컬럼 마이그레이션 (Is_Visible)
    if (boardsSheet) {
        const headers = boardsSheet.getRange(1, 1, 1, boardsSheet.getLastColumn()).getValues()[0];
        let visibleIdx = headers.indexOf("Is_Visible");
        if (visibleIdx === -1) {
            boardsSheet.getRange(1, headers.length + 1).setValue("Is_Visible");
            visibleIdx = headers.length;
            headers.push("Is_Visible");
            const lastRow = boardsSheet.getLastRow();
            if (lastRow > 1) {
                const range = boardsSheet.getRange(2, visibleIdx + 1, lastRow - 1, 1);
                const values = [];
                for (let i = 0; i < lastRow - 1; i++) values.push(["TRUE"]);
                range.setValues(values);
            }
        }
    }

    // 7. M3 소프트 삭제 5개 컬럼 마이그레이션 (Posts, Comments, Topics, Boards 끝에 추가, 기존 행 빈 칸 유지)
    ensureSoftDeleteColumns_(postsSheet);
    ensureSoftDeleteColumns_(commentsSheet);
    ensureSoftDeleteColumns_(topicsSheet);
    ensureSoftDeleteColumns_(boardsSheet);

    // 8. M4 보드 정책·고정·카드색·승인·주제 숨김 컬럼 및 Reactions 시트 생성 (기존 행 빈 칸 유지)
    ensureColumns_(boardsSheet, BOARD_POLICY_COLUMNS);
    ensureColumns_(boardsSheet, BOARD_THEME_COLUMNS);
    ensureColumns_(boardsSheet, BOARD_COVER_COLUMNS);
    ensureColumns_(boardsSheet, BOARD_JOIN_COLUMNS);
    ensureColumns_(postsSheet, POST_M4_COLUMNS);
    ensureColumns_(topicsSheet, TOPIC_M4_COLUMNS);
    ensureReactionsSheet_();

    // 9. M5 링크 분리·미리보기·교체 첨부 컬럼 추가 (기존 행 빈 칸 유지)
    ensureColumns_(postsSheet, POST_M5_COLUMNS);
}

/**
 * 글/댓글의 작성자 본인 여부 또는 관리자 세션 여부를 검증합니다.
 * 관리자면 통과. 아니면 시트 활성(Active) 행의 Author_ID(서명 게스트 토큰이면 '.' 앞 정규화)와
 * 세션 userId가 둘 다 비어 있지 않고 같을 때만 통과. Author_ID 컬럼이 없으면 관리자만 통과.
 */
function verifyOwnership_(sheetName, idColumn, itemId, session) {
    if (!session || !session.identity) {
        return false;
    }
    // 1. 검증된 관리자 세션이면 통과 (평문 adminPassword는 받지 않음)
    if (session.identity.kind === "admin") {
        return true;
    }

    const sessionUserId = normalizeAuthorIdForCompare_(
        session.identity.kind === "guest"
            ? (session.guestId || session.identity.userId)
            : session.identity.userId
    );
    if (!sessionUserId) return false;

    // 2. 시트 활성 행의 작성자 ID 검증 (Deleted 행은 제외)
    const sheet = typeof sheetName === "string" ? getSheet_(sheetName) : sheetName;
    if (!sheet) return false;
    const rowIndex = findActiveRowIndex_(sheet, idColumn, itemId);
    if (rowIndex === -1) return false;

    const values = sheet.getDataRange().getValues();
    const headers = values[0];
    const authorIdIdx = headers.indexOf("Author_ID");
    // Author_ID 컬럼이 없으면 관리자만 허용
    if (authorIdIdx === -1) return false;

    const savedAuthorId = normalizeAuthorIdForCompare_(values[rowIndex - 1][authorIdIdx]);
    return savedAuthorId !== "" && savedAuthorId === sessionUserId;
}

/**
 * 학생 회원가입 처리 핸들러
 */
function handleStudentRegister_(data) {
    const settings = getAppSettings_();
    if (String(settings.Allow_Student_Signup || "").toUpperCase() !== "TRUE") {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "현재 학생 회원가입이 비활성화되어 있습니다." });
    }
    if (!isSelfRegisterAllowed_(settings)) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "선생님이 등록한 학생만 로그인할 수 있어요. 이름과 비밀번호를 선생님께 받아 주세요." });
    }

    const userName = String((data && data.userName) || "").trim();
    const password = String((data && data.password) || "").trim();

    if (!userName || !password) {
        return JSONResponse_({ success: false, code: "INVALID_CREDENTIALS", message: "이름과 비밀번호를 모두 입력해 주세요." });
    }
    const nameCheck = validateStudentName_(userName);
    if (!nameCheck.ok) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: nameCheck.reason });
    }

    // PBKDF2 해싱은 잠금 밖에서 수행해 스크립트 락 점유 시간을 최소화한다.
    const hashedPassword = hashStudentPassword_(password);

    let createdUserId = null;
    let duplicateFound = false;
    let removedFound = false;
    let rotated = null;

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(WRITE_LOCK_WAIT_MS)) {
        return JSONResponse_({ success: false, code: "LOCK_BUSY", message: "서버가 혼잡합니다. 잠시 후 다시 시도해 주세요." });
    }
    try {
        const sheet = getSheet_("Users");
        const values = sheet.getDataRange().getValues();
        const headers = values[0] || [];
        const nameIdx = headers.indexOf("User_Name");
        const statusIdx = headers.indexOf("Status");

        // 활성 학생 중복 체크. [v1.23.0] 명단에서 뺀 학생이 같은 이름으로 스스로 다시 가입하는 것도 막는다(교사의 일괄 등록은 됨).
        for (let i = 1; i < values.length; i++) {
            if (normalizeSheetText_(values[i][nameIdx]) !== userName) continue;
            if (statusIdx !== -1 && isRowDeleted_(values[i][statusIdx])) {
                removedFound = true;
                continue;
            }
            duplicateFound = true;
            break;
        }

        if (!duplicateFound && !removedFound) {
            createdUserId = "user_" + Utilities.getUuid();
            const timestamp = new Date().toISOString();
            const headers = values[0];

            const rowDataObj = {
                "User_ID": createdUserId,
                "User_Name": "'" + userName,
                "Password": "'" + hashedPassword,
                "Role": "Participant",
                "Created_At": timestamp
            };

            const newRow = headers.map(h => rowDataObj[h] !== undefined ? rowDataObj[h] : "");
            sheet.appendRow(newRow);
            SpreadsheetApp.flush();
            invalidateUsersCache_();
            const pwFp = computeFingerprint_(hashedPassword);
            const identity = { kind: "student", userId: createdUserId, userName: userName, pwFp: pwFp };
            rotated = rotateSessionNoLock_(data && data.session, identity);
        }
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }

    if (duplicateFound) {
        return JSONResponse_({ success: false, message: "이미 가입된 이름입니다. 다른 이름을 사용해 주세요." });
    }
    if (removedFound) {
        return JSONResponse_({ success: false, message: "이 이름으로는 가입할 수 없습니다. 선생님께 말씀해 주세요." });
    }

    return JSONResponse_({
        success: true,
        session: rotated.token,
        identity: { kind: "student", userId: createdUserId, userName: userName },
        userId: createdUserId,
        userName: userName,
        role: "Participant",
        message: "회원가입이 완료되었습니다!"
    });
}

/**
 * 학생 비밀번호 셀을 잠금 안에서 안전하게 새 해시로 갱신한다(평문 변환 및 구 반복 수 재해시 공용).
 * 쓰기 직전 현재 셀 값이 expectedStoredPw와 다르면(교사 초기화 경합) 덮어쓰지 않고 raceChanged를 반환한다.
 */
function upgradeStudentPasswordCell_(sheet, userId, expectedStoredPw, upgradedHash) {
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(10000)) {
        return { ok: false, lockBusy: true, raceChanged: false };
    }
    try {
        const latestValues = sheet.getDataRange().getValues();
        const latestHeaders = latestValues[0] || [];
        const latestIdIdx = latestHeaders.indexOf("User_ID");
        const latestPwIdx = latestHeaders.indexOf("Password");
        let latestRow = -1;
        for (let r = 1; r < latestValues.length; r++) {
            if (normalizeSheetText_(latestValues[r][latestIdIdx]) === userId) {
                latestRow = r + 1;
                break;
            }
        }
        if (latestRow === -1 || latestPwIdx === -1) {
            return { ok: false, lockBusy: false, raceChanged: true };
        }
        const currentCellPw = normalizeSheetText_(latestValues[latestRow - 1][latestPwIdx]);
        if (!constantTimeEquals_(currentCellPw, expectedStoredPw)) {
            return { ok: false, lockBusy: false, raceChanged: true };
        }
        sheet.getRange(latestRow, latestPwIdx + 1).setValue("'" + upgradedHash);
        SpreadsheetApp.flush();
        runBestEffortCacheSteps_("upgradeStudentPasswordCell_ 사용자 캐시 무효화", [
            function () { invalidateUsersCache_(); }
        ]);
        return { ok: true, lockBusy: false, raceChanged: false };
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }
}

/**
 * 학생 로그인 처리 핸들러
 */
function handleStudentLogin_(data) {
    const userName = String((data && data.userName) || "").trim();
    const password = String((data && data.password) || "").trim();

    if (!userName || !password) {
        return JSONResponse_({ success: false, code: "INVALID_CREDENTIALS", message: "이름과 비밀번호를 입력해 주세요." });
    }

    const rlKey = "RL_STU_" + userName;
    const rlPerson = rateLimitPersonKey_(readSession_(data && data.session));
    const rl = checkSharedRateLimit_(rlKey, rlPerson, RATE_LIMIT_STUDENT_NAME_MAX);
    if (!rl.allowed) {
        return JSONResponse_({
            success: false,
            code: "RATE_LIMITED",
            retryAfterSec: rl.retryAfterSec,
            message: "로그인 시도가 너무 많습니다. 잠시 후 다시 시도해 주세요."
        });
    }

    const sheet = getSheet_("Users");
    const values = sheet.getDataRange().getValues();
    const nameIdx = values[0].indexOf("User_Name");
    const pwIdx = values[0].indexOf("Password");
    const idIdx = values[0].indexOf("User_ID");
    const roleIdx = values[0].indexOf("Role");
    const statusIdx = values[0].indexOf("Status");

    for (let i = 1; i < values.length; i++) {
        // [v1.23.0] 명단에서 뺀 학생은 로그인할 수 없다(같은 이름의 지금 학생이 있으면 그 학생으로).
        if (statusIdx !== -1 && isRowDeleted_(values[i][statusIdx])) continue;
        if (normalizeSheetText_(values[i][nameIdx]) === userName) {
            const storedPw = normalizeSheetText_(values[i][pwIdx]);
            const userId = normalizeSheetText_(values[i][idIdx]);
            const role = normalizeSheetText_(values[i][roleIdx]);

            let matched = false;
            let finalStoredPw = storedPw;

            if (isHashedStudentPassword_(storedPw)) {
                matched = verifyHashedStudentPassword_(password, storedPw);
                if (matched) {
                    const storedIter = parseStudentPasswordHashIterations_(storedPw);
                    if (storedIter > PBKDF2_ITERATIONS) {
                        const rehashed = hashStudentPassword_(password);
                        const upgradeRes = upgradeStudentPasswordCell_(sheet, userId, storedPw, rehashed);
                        if (upgradeRes.raceChanged) {
                            return JSONResponse_({
                                success: false,
                                code: "INVALID_CREDENTIALS",
                                message: "비밀번호가 변경되었습니다. 다시 로그인해 주세요."
                            });
                        }
                        if (upgradeRes.ok) {
                            finalStoredPw = rehashed;
                        }
                    }
                }
            } else if (storedPw !== "" && constantTimeEquals_(storedPw, password)) {
                // 평문 비밀번호 자동 변환: 해싱은 잠금 밖에서 수행하고, 쓰기 직전 잠금 안에서 현재 셀 값을 재확인한다.
                const upgradedHash = hashStudentPassword_(password);
                const upgradeRes = upgradeStudentPasswordCell_(sheet, userId, storedPw, upgradedHash);
                if (upgradeRes.lockBusy) {
                    return JSONResponse_({ success: false, message: "서버가 혼잡합니다. 잠시 후 다시 시도해 주세요." });
                }
                if (upgradeRes.raceChanged) {
                    return JSONResponse_({
                        success: false,
                        code: "INVALID_CREDENTIALS",
                        message: "비밀번호가 변경되었습니다. 다시 로그인해 주세요."
                    });
                }
                if (upgradeRes.ok) {
                    matched = true;
                    finalStoredPw = upgradedHash;
                }
            }

            if (matched) {
                clearRateLimit_(rlKey + "|" + rlPerson);
                const pwFp = computeFingerprint_(finalStoredPw);
                const identity = { kind: "student", userId: userId, userName: userName, pwFp: pwFp };
                const rotated = rotateSession_(data && data.session, identity);
                return JSONResponse_({
                    success: true,
                    session: rotated.token,
                    identity: { kind: "student", userId: userId, userName: userName },
                    userId: userId,
                    userName: userName,
                    role: role
                });
            } else {
                recordSharedRateLimitFailure_(rlKey, rlPerson);
                return JSONResponse_({ success: false, code: "INVALID_CREDENTIALS", message: "비밀번호가 일치하지 않습니다." });
            }
        }
    }

    recordSharedRateLimitFailure_(rlKey, rlPerson);
    return JSONResponse_({ success: false, code: "INVALID_CREDENTIALS", message: "가입 정보가 없는 이름입니다." });
}

/**
 * 프로젝트 보드별 참여 학생 권한 설정 업데이트 핸들러
 * [v1.25.0] base: 이 프로젝트의 학생 권한(""=환경 설정 따르기, Editor, Viewer). 보내지 않으면 그대로 둔다.
 * permissions: 바꾼 학생만 [{ userId, level }]. level이 ""이면 따로 정한 것을 지워 프로젝트를 따르게 한다.
 */
function handleUpdateBoardPermissions_(data) {
    const auth = requireAdmin_(data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }
    const levels = ["", "Editor", "Viewer"];
    const permissions = Array.isArray(data.permissions) ? data.permissions : [];
    const hasBase = data.base !== undefined;
    if ((hasBase && levels.indexOf(data.base) === -1) || permissions.some(function (p) { return !p || levels.indexOf(p.level) === -1; })) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "권한 값이 올바르지 않습니다." });
    }

    const res = withScriptLock_(function () {
        const boardId = String(data.boardId || "").trim();
        const sheet = getSheet_("Board_Permissions");
        if (!sheet) return JSONResponse_({ success: false, message: "권한 테이블을 찾을 수 없습니다." });
        const boardsSheet = getSheet_("Boards");
        const boardRow = findActiveRowIndex_(boardsSheet, "Board_ID", boardId);
        if (boardRow === -1) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }

        const wanted = {};
        permissions.forEach(function (perm) {
            const uid = String(perm.userId || "").trim();
            if (uid) wanted[uid] = perm.level;
        });

        const writeStudents = function () {
            if (Object.keys(wanted).length === 0) return;
            const values = sheet.getDataRange().getValues();
            const headers = values[0];
            const boardIdx = headers.indexOf("Board_ID");
            const userIdx = headers.indexOf("User_ID");
            const levelIdx = headers.indexOf("Permission_Level");
            const seen = {};
            let changed = false;
            const levelColumn = values.slice(1).map(function (row) {
                const uid = String(row[userIdx]).trim();
                if (String(row[boardIdx]).trim() !== boardId || !Object.prototype.hasOwnProperty.call(wanted, uid)) return [row[levelIdx]];
                seen[uid] = true;
                if (normalizeSheetText_(row[levelIdx]) !== wanted[uid]) changed = true;
                return [wanted[uid]];
            });
            if (changed) sheet.getRange(2, levelIdx + 1, levelColumn.length, 1).setValues(levelColumn);
            const added = Object.keys(wanted).filter(function (uid) { return !seen[uid] && wanted[uid]; }).map(function (uid) {
                const rowObj = { "Permission_ID": "perm_" + Utilities.getUuid(), "Board_ID": boardId, "User_ID": uid, "Permission_Level": wanted[uid] };
                return headers.map(function (h) { return rowObj[h] !== undefined ? rowObj[h] : ""; });
            });
            if (added.length > 0) sheet.getRange(sheet.getLastRow() + 1, 1, added.length, headers.length).setValues(added);
        };
        const writeBase = function () {
            if (!hasBase) return;
            const headers = data.base
                ? ensureColumns_(boardsSheet, BOARD_PERMISSION_COLUMNS)
                : boardsSheet.getRange(1, 1, 1, boardsSheet.getLastColumn()).getValues()[0];
            const baseIndex = headers.indexOf("Student_Permission") + 1;
            if (baseIndex > 0) boardsSheet.getRange(boardRow, baseIndex).setValue(data.base);
        };
        writeStudents();
        writeBase();

        SpreadsheetApp.flush();
        invalidateBoardPermissionsCache_();
        invalidateBoardsMetaCache_();
        clearCache_();
        bumpBoardVersion_(boardId);
        return null;
    });

    if (res) {
        return res;
    }

    return JSONResponse_({ success: true, message: "참여자 권한이 업데이트되었습니다." });
}

/**
 * 특정 보드의 가입 학생 전체 리스트 및 보드 권한 조회 핸들러 (관리자 전용)
 */
function handleGetBoardPermissions_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const boardId = String((data && data.boardId) || "").trim();
    const usersSheet = getSheet_("Users");
    const permSheet = getSheet_("Board_Permissions");

    if (!usersSheet || !permSheet) {
        return JSONResponse_({ success: false, message: "필수 데이터 시트가 없습니다." });
    }

    const authState = getSettingsWithAuthState_();
    const defaultLevel = normalizePermissionLevel_(
        authState && authState.settings && authState.settings.Default_Permission_Level,
        "Editor"
    );

    const usersData = getSheetDataAsObjects_(usersSheet);
    const permData = readBoardPermissionsCached_();
    const base = normalizePermissionLevel_((findBoardMeta_(boardId) || {}).Student_Permission, "");

    const boardPermMap = {};
    permData.forEach(p => {
        if (String(p.Board_ID).trim() === boardId) {
            boardPermMap[String(p.User_ID).trim()] = normalizePermissionLevel_(p.Permission_Level, "");
        }
    });

    const studentList = usersData
        .filter(u => u.Role === "Participant" && isRowActive_(u.Status))
        .map(u => {
            const uid = String(u.User_ID).trim();
            return {
                userId: uid,
                userName: String(u.User_Name).replace(/^'/, ""),
                level: boardPermMap[uid] || base || defaultLevel,
                own: boardPermMap[uid] || ""
            };
        });

    return JSONResponse_({ success: true, students: studentList, base: base, defaultLevel: defaultLevel });
}

function handleGetAppSettings_(data) {
    const auth = requireAdmin_(data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }
    const rawSettings = getAppSettings_();
    const safeSettings = {};
    for (const k in rawSettings) {
        if (k === "Admin_Password" || k === "View_Password") continue;
        safeSettings[k] = rawSettings[k];
    }
    safeSettings.Default_Permission_Level = normalizePermissionLevel_(rawSettings.Default_Permission_Level, "Editor");
    safeSettings.Lobby_Layout = normalizeLobbyLayout_(rawSettings.Lobby_Layout);
    safeSettings.App_Title = normalizeLobbyHeaderText_(rawSettings.App_Title) || "모아폴리오";
    safeSettings.App_Subtitle = normalizeLobbyHeaderText_(rawSettings.App_Subtitle);
    if (safeSettings.Trash_Retention_Days === undefined || normalizeSheetText_(safeSettings.Trash_Retention_Days) === "") {
        safeSettings.Trash_Retention_Days = "30";
    }
    const savedAdminPw = normalizeSheetText_(rawSettings.Admin_Password);
    const savedViewPw = normalizeSheetText_(rawSettings.View_Password);
    safeSettings.isAdminPasswordSet = savedAdminPw !== "" ? "TRUE" : "FALSE";
    safeSettings.isViewPasswordSet = savedViewPw !== "" ? "TRUE" : "FALSE";
    safeSettings.isDefaultAdminPassword = savedAdminPw === "1111" ? "TRUE" : "FALSE";
    return JSONResponse_({ success: true, settings: safeSettings });
}

function handleVerifyViewPassword_(data) {
    const auth = resolveWriteSession_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const rlPerson = rateLimitPersonKey_(auth.session);
    const rl = checkSharedRateLimit_("RL_VIEW", rlPerson, RATE_LIMIT_SHARED_MAX);
    if (!rl.allowed) {
        return JSONResponse_({
            success: false,
            code: "RATE_LIMITED",
            retryAfterSec: rl.retryAfterSec,
            message: "시도 횟수가 너무 많습니다. 잠시 후 다시 시도해 주세요."
        });
    }

    const settings = getAppSettings_();
    const savedViewPassword = normalizeSheetText_(settings.View_Password);
    const inputPassword = String((data && data.password) || "").trim();
    
    if (savedViewPassword === "") {
        return JSONResponse_({ success: true });
    }
    
    if (constantTimeEquals_(savedViewPassword, inputPassword)) {
        clearRateLimit_("RL_VIEW|" + rlPerson);
        const viewGen = syncSecretGeneration_("VIEW", savedViewPassword);
        invalidateSettingsCache_();
        const latestSess = readSession_(data.session);
        if (!latestSess) {
            return JSONResponse_({
                success: false,
                code: "SESSION_EXPIRED",
                message: "세션이 만료되었습니다. 다시 접속해 주세요."
            });
        }
        if (!latestSess.grants) latestSess.grants = {};
        latestSess.grants.view = { gen: viewGen };
        saveSession_(String(data.session).trim(), latestSess);
        return JSONResponse_({ success: true });
    } else {
        recordSharedRateLimitFailure_("RL_VIEW", rlPerson);
        return JSONResponse_({ success: false, code: "INVALID_CREDENTIALS", message: "보기 암호가 틀렸습니다." });
    }
}

/**
 * [2026-11-27] M3 가벼운 동기화 핸들러 (checkVersion).
 * 시트를 읽지 않고 CacheService의 버전 값(VER_LOBBY, VER_BOARD_<id>)과 M2a 메타/세션 게이트만 사용한다.
 * PropertiesService를 호출하지 않는다.
 */
/**
 * [2026-12-13] 버전 문자열 비교. "1.10.0" > "1.9.2". 앞의 v는 무시한다.
 * a가 크면 1, 같으면 0, 작으면 -1.
 */
function compareAppVersions_(a, b) {
    const pa = String(a || "").replace(/^v/i, "").split(".").map(function (x) { return parseInt(x, 10) || 0; });
    const pb = String(b || "").replace(/^v/i, "").split(".").map(function (x) { return parseInt(x, 10) || 0; });
    for (let i = 0; i < Math.max(pa.length, pb.length, 3); i++) {
        const x = pa[i] || 0, y = pb[i] || 0;
        if (x !== y) return x > y ? 1 : -1;
    }
    return 0;
}

/**
 * [2026-12-13] latest.json 내용을 화면에 보낼 모양으로 거른다(알 수 없는 값·긴 글은 버림).
 */
function sanitizeLatestRelease_(raw) {
    if (!raw || typeof raw !== "object") return null;
    const version = String(raw.version || "").trim();
    if (!/^\d+\.\d+\.\d+$/.test(version)) return null;
    const httpsOnly = function (u) {
        const v = String(u || "").trim();
        return /^https:\/\/(github\.com\/juzack\/MoaFolio|juzack\.github\.io\/MoaFolio)(\/|$)/.test(v) ? v : "";
    };
    // 원격 조절(v1.3.1~). 값이 없거나 이상하면 기본값을 쓴다.
    const rc = raw.check && typeof raw.check === "object" ? raw.check : {};
    let hours = Number(rc.intervalHours);
    if (!isFinite(hours) || hours <= 0) hours = UPDATE_CHECK_TTL_MS_ / 3600000;
    hours = Math.min(UPDATE_CHECK_MAX_HOURS_, Math.max(UPDATE_CHECK_MIN_HOURS_, hours));
    const stopAt = String(rc.stopAtVersion || "").trim();
    const check = {
        intervalHours: hours,
        enabled: rc.enabled !== false,
        stopAtVersion: /^\d+\.\d+\.\d+$/.test(stopAt) ? stopAt : ""
    };
    const notes = Array.isArray(raw.notes) ? raw.notes.slice(0, 5).map(function (n) { return String(n || "").slice(0, 200); }).filter(Boolean) : [];
    return {
        version: version,
        date: String(raw.date || "").slice(0, 20),
        title: String(raw.title || "").slice(0, 100),
        notes: notes,
        releaseUrl: httpsOnly(raw.releaseUrl),
        guideUrl: httpsOnly(raw.guideUrl),
        check: check
    };
}

/**
 * [2026-12-13 v1.3.1] 이 사본이 지금 알림 확인을 해야 하는지와, 다음 확인까지의 간격.
 * - enabled가 false이거나, 이 사본 버전이 stopAtVersion 이상이면 멈춘다(알림 없음, 7일에 한 번 설정만 다시 읽음).
 */
function updateCheckPolicy_(info) {
    if (!info) return { active: false, ttlMs: UPDATE_CHECK_FAIL_TTL_MS_ };
    const c = info.check || {};
    const stopped = c.enabled === false || (c.stopAtVersion && compareAppVersions_(APP_VERSION, c.stopAtVersion) >= 0);
    if (stopped) return { active: false, ttlMs: UPDATE_CHECK_PAUSED_TTL_MS_ };
    return { active: true, ttlMs: (Number(c.intervalHours) || 24) * 3600000 };
}

/**
 * [2026-12-13] 최신 버전 정보를 가져온다. 결과는 스크립트 속성에 하루(실패는 1시간) 보관한다.
 * 수업 중 요청마다 외부에 묻지 않으려는 것. force면 보관값을 무시하고 바로 묻는다.
 * 실패해도 예외를 던지지 않고 null을 돌려준다(알림을 띄우지 않을 뿐).
 */
function getLatestReleaseInfo_(force) {
    const props = PropertiesService.getScriptProperties();
    const now = Date.now();
    if (!force) {
        const at = Number(props.getProperty("UPDATE_CHECK_AT") || 0);
        const cached = props.getProperty("UPDATE_CHECK_JSON");
        let cachedInfo = null;
        if (cached) {
            try { cachedInfo = sanitizeLatestRelease_(JSON.parse(cached)); } catch (e) { cachedInfo = null; }
        }
        // 주기는 지난번에 받은 latest.json의 check 설정을 따른다(실패였으면 1시간).
        const ttl = updateCheckPolicy_(cachedInfo).ttlMs;
        if (at && now - at < ttl) {
            return cachedInfo;
        }
    }
    let info = null;
    try {
        const res = UrlFetchApp.fetch(UPDATE_INFO_URL_, { muteHttpExceptions: true, followRedirects: true });
        if (res.getResponseCode() === 200) {
            info = sanitizeLatestRelease_(JSON.parse(res.getContentText()));
        }
    } catch (e) {
        console.warn("새 버전 확인 실패: " + e);
        info = null;
    }
    try {
        props.setProperty("UPDATE_CHECK_JSON", info ? JSON.stringify(info) : "");
        props.setProperty("UPDATE_CHECK_AT", String(now));
    } catch (e) { /* 보관 실패는 무시 */ }
    return info;
}

// ---- 업데이트 점검: 파일 하나를 빠뜨리거나, 저장만 하고 배포하지 않은 것을 알아챈다 ----
// 화면 파일마다 "MoaFolio-File: <이름> <버전>" 표시가 들어 있다. 이름까지 적어 두어 다른 파일에 붙여 넣은 것도 가린다.
const HTML_FILE_NAMES_ = ["Index", "JavaScript", "Stylesheet"];

/** 파일마다 들어 있는 버전. { "code.gs": "1.2.3", Index: "", ... } 표시가 없으면 빈 글자(옛 버전이거나 다른 내용). */
function readInstalledFileVersions_() {
    const versions = { "code.gs": APP_VERSION };
    HTML_FILE_NAMES_.forEach(function (name) {
        let found = "";
        try {
            const m = /MoaFolio-File: ([A-Za-z]+) (\d+\.\d+\.\d+)/.exec(HtmlService.createHtmlOutputFromFile(name).getContent());
            if (m && m[1] === name) found = m[2];
        } catch (e) {
            console.warn(name + " 파일을 읽지 못함: ", e);
        }
        versions[name] = found;
    });
    return versions;
}

/** 가장 새 파일과 버전이 다른(덜 바뀐) 파일. 반환: { newest, files: ["JavaScript.html", ...] } */
function findOutdatedFiles_() {
    const versions = readInstalledFileVersions_();
    const names = Object.keys(versions);
    let newest = APP_VERSION;
    names.forEach(function (n) {
        if (versions[n] && compareAppVersions_(versions[n], newest) > 0) newest = versions[n];
    });
    const files = names.filter(function (n) { return versions[n] !== newest; })
        .map(function (n) { return n === "code.gs" ? n : n + ".html"; });
    return { newest: newest, files: files };
}

/** 시트를 알아보는 짧은 표시. 시트 주소는 알 수 없다. */
function sheetFingerprint_() {
    return computeSha256Hex_("moafolio-sheet:" + getSpreadsheet_().getId()).substring(0, 16);
}

/** 배포된 웹앱이 시트 메뉴의 물음에 답하는 값(버전과 시트 표시뿐). */
function buildDeployedVersionInfo_() {
    return { app: "MoaFolio", version: APP_VERSION, sheet: sheetFingerprint_() };
}

/**
 * 학생이 여는 주소에 지금 배포된 버전을 묻는다.
 * state: "none"(주소 없음) "ok"(답 받음) "old"(이 물음을 모르는 옛 버전) "unknown"(확인 못 함)
 */
function probeDeployedWebApp_(url) {
    const clean = normalizeSheetText_(url);
    if (!isValidGuidedWebAppUrl_(clean)) return { state: "none", version: "", sameSheet: true };
    try {
        const res = UrlFetchApp.fetch(clean + "?action=version", { muteHttpExceptions: true, followRedirects: true });
        const body = res.getResponseCode() === 200 ? String(res.getContentText() || "") : "";
        let info = null;
        try { info = JSON.parse(body); } catch (e) { info = null; }
        if (info && info.app === "MoaFolio" && /^\d+\.\d+\.\d+$/.test(String(info.version))) {
            return { state: "ok", version: String(info.version), sameSheet: info.sheet === sheetFingerprint_() };
        }
        const m = /site-footer-version[^v]{0,24}v(\d+\.\d+\.\d+)/.exec(body);
        if (m) return { state: "old", version: m[1], sameSheet: true };
    } catch (e) {
        console.warn("배포된 버전 확인 실패: ", e);
    }
    return { state: "unknown", version: "", sameSheet: true };
}

/** 교사 화면용: 배포된 파일들의 버전이 섞였는지. 이상이 없었던 결과만 6시간 기억한다. */
function findOutdatedFilesCached_() {
    const key = "FILES_OK_" + APP_VERSION;
    const cache = CacheService.getScriptCache();
    if (cache.get(key) === "1") return { newest: APP_VERSION, files: [] };
    const res = findOutdatedFiles_();
    if (res.files.length === 0) {
        try { cache.put(key, "1", SESSION_TTL_SEC); } catch (e) {}
    }
    return res;
}

/**
 * [2026-12-13] 교사 화면의 새 버전 알림용. 교사(관리자)만 부를 수 있다.
 */
function handleCheckAppUpdate_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }
    const outdated = findOutdatedFilesCached_();
    if (outdated.files.length > 0) {
        return JSONResponse_({ success: true, current: APP_VERSION, hasUpdate: false, incomplete: outdated });
    }
    const latest = getLatestReleaseInfo_(false);
    if (!latest || !updateCheckPolicy_(latest).active || compareAppVersions_(latest.version, APP_VERSION) <= 0) {
        return JSONResponse_({ success: true, current: APP_VERSION, hasUpdate: false });
    }
    return JSONResponse_({ success: true, current: APP_VERSION, hasUpdate: true, latest: latest });
}

function handleCheckVersion_(data) {
    const auth = resolveWriteSession_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    if (!auth.isAdmin && !hasValidViewGrant_(auth.session)) {
        return JSONResponse_({
            success: true,
            locked: "view"
        });
    }

    const boardId = String((data && data.boardId) || "").trim();
    if (boardId) {
        const boardMeta = findBoardMeta_(boardId);
        if (!boardMeta) {
            return JSONResponse_({
                success: false,
                code: "NOT_FOUND",
                message: "프로젝트를 찾을 수 없습니다."
            });
        }
        const isHidden = String(boardMeta.Is_Visible || "").trim().toUpperCase() === "FALSE";
        if (isHidden && !auth.isAdmin) {
            return JSONResponse_({
                success: false,
                code: "NOT_FOUND",
                message: "프로젝트를 찾을 수 없습니다."
            });
        }
        if (!auth.isAdmin && !hasValidBoardGrant_(auth.session, boardId, boardMeta.Board_Password)) {
            return JSONResponse_({
                success: true,
                locked: "board",
                board: {
                    Board_ID: boardMeta.Board_ID,
                    Board_Name: boardMeta.Board_Name,
                    hasPassword: true
                }
            });
        }
        const versionResponse = {
            success: true,
            lobbyVersion: getOrInitVersion_(VER_LOBBY_KEY),
            boardVersion: getOrInitVersion_(VER_BOARD_PREFIX + boardId)
        };
        // [v1.19.0] 화면이 아는 프로젝트 버전과 다르면 내용까지 한 번에 돌려준다(확인 → 받기 두 번 왕복을 한 번으로).
        // 로비 버전도 바뀌었으면 화면이 따로 받으므로 내용은 붙이지 않는다.
        const knownBoardVersion = data && data.knownBoardVersion != null ? String(data.knownBoardVersion) : "";
        const knownLobbyVersion = data && data.knownLobbyVersion != null ? String(data.knownLobbyVersion) : "";
        if (knownBoardVersion
            && String(versionResponse.boardVersion) !== knownBoardVersion
            && String(versionResponse.lobbyVersion) === knownLobbyVersion) {
            const boardData = buildCheckVersionBoardData_(data, boardId);
            if (boardData) versionResponse.boardData = boardData;
        }
        return JSONResponse_(versionResponse);
    }

    return JSONResponse_({
        success: true,
        lobbyVersion: getOrInitVersion_(VER_LOBBY_KEY)
    });
}

/** [v1.19.0] checkVersion에 붙여 줄 프로젝트 내용. getBoardData와 같은 함수(권한 확인 포함)를 그대로 쓰고, 실패하면 붙이지 않는다. */
function buildCheckVersionBoardData_(data, boardId) {
    try {
        // checkVersion은 스키마 확인을 건너뛰므로 내용을 읽기 전에 여기서 한다.
        ensureSchema_();
        const response = handleGetBoardData_({ session: data && data.session, boardId: boardId });
        const result = response && typeof response.getContent === "function" ? JSON.parse(response.getContent()) : response;
        if (!result || result.success !== true || result.locked) return null;
        perfNote_("checkVersionData", 1);
        return result;
    } catch (e) {
        console.warn("버전 확인에 내용 붙이기 실패(화면이 따로 받음): ", e);
        return null;
    }
}

/** [v1.7.4] 휴지통 카드 미리보기 글자 수 */
const TRASH_PREVIEW_MAX_LEN = 120;

/** [v1.7.4] 휴지통 카드 미리보기: 줄바꿈·연속 공백을 한 칸으로, 길면 잘라 말줄임표를 붙인다(화면은 textContent로 넣음). */
function buildTrashPreviewText_(raw, maxLen) {
    let s = normalizeSheetText_(raw);
    if (!s) return "";
    s = s.replace(/[\u0000-\u001F\u007F]+/g, " ").replace(/\s+/g, " ").trim();
    const max = Number(maxLen) > 0 ? Number(maxLen) : TRASH_PREVIEW_MAX_LEN;
    if (s.length > max) s = s.slice(0, max).trim() + "...";
    return s;
}

/** [v1.7.4] 휴지통 카드의 첨부 종류: image, video, audio, pdf, file, 없으면 "" */
function describeTrashFileKind_(fileId, mime) {
    if (!fileId) return "";
    const m = String(mime || "");
    if (m.indexOf("image/") === 0) return "image";
    if (m.indexOf("video/") === 0) return "video";
    if (m.indexOf("audio/") === 0) return "audio";
    if (m === "application/pdf") return "pdf";
    return "file";
}

/**
 * [2026-11-27] M3 휴지통 목록 조회 (관리자 전용, listTrash).
 * Deleted_Root=TRUE인 항목만 최근 순으로 반환한다.
 */
function handleListTrash_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const filterBoardId = String((data && data.boardId) || "").trim();
    const bRows = getSheetDataAsObjects_(getSheet_("Boards"));
    const tRows = getSheetDataAsObjects_(getSheet_("Topics"));
    const pRows = readContentRows_("Posts");
    const cRows = readContentRows_("Comments");

    const boardNameMap = {};
    for (let i = 0; i < bRows.length; i++) {
        const bid = String(bRows[i].Board_ID || "").trim();
        if (bid) boardNameMap[bid] = normalizeSheetText_(bRows[i].Board_Name);
    }

    const cascadeCountByOp = {};
    const hasFilesByOp = {};
    // [v1.7.4] 함께 지운 항목을 종류별로 센다(주제·글·댓글).
    const cascadeByOp = {};
    const countRowForOp = function (row, isPost, kindKey) {
        if (!isRowDeleted_(row.Status)) return;
        const opId = normalizeSheetText_(row.Delete_Op_ID);
        if (!opId) return;
        const isRoot = normalizeSheetText_(row.Deleted_Root).toUpperCase() === "TRUE";
        if (!isRoot) {
            cascadeCountByOp[opId] = (cascadeCountByOp[opId] || 0) + 1;
            if (kindKey) {
                if (!cascadeByOp[opId]) cascadeByOp[opId] = { topics: 0, posts: 0, comments: 0 };
                cascadeByOp[opId][kindKey]++;
            }
        }
        if (isPost && (normalizeSheetText_(row.File_ID) !== "" || normalizeSheetText_(row.Replaced_File_IDs) !== "")) {
            hasFilesByOp[opId] = true;
        }
    };

    for (let i = 0; i < bRows.length; i++) countRowForOp(bRows[i], false, "");
    for (let i = 0; i < tRows.length; i++) countRowForOp(tRows[i], false, "topics");
    for (let i = 0; i < pRows.length; i++) countRowForOp(pRows[i], true, "posts");
    for (let i = 0; i < cRows.length; i++) countRowForOp(cRows[i], false, "comments");

    // [v1.7.4] 카드 미리보기용: 댓글이 달린 글 제목, 삭제한 사람 이름
    const postNameMap = {};
    for (let i = 0; i < pRows.length; i++) {
        const pid = String(pRows[i].Post_ID || "").trim();
        if (pid) postNameMap[pid] = normalizeSheetText_(pRows[i].Name);
    }
    let userNameMap = null;
    const describeDeleter = function (rawId) {
        const id = normalizeSheetText_(rawId);
        if (!id) return "";
        if (id === "teacher_admin") return "교사";
        if (id === "system") return "";
        if (id.indexOf("guest_") === 0) return "손님";
        if (!userNameMap) {
            userNameMap = {};
            try {
                const uRows = getSheetDataAsObjects_(getSheet_("Users"));
                for (let u = 0; u < uRows.length; u++) {
                    const uid = String(uRows[u].User_ID || "").trim();
                    if (uid) userNameMap[uid] = normalizeSheetText_(uRows[u].User_Name);
                }
            } catch (e) {}
        }
        return userNameMap[id] || "";
    };

    const items = [];
    const pushRootItem = function (kind, row, idVal, boardIdVal, titleVal, authorNameVal) {
        if (!isRowDeleted_(row.Status)) return;
        if (normalizeSheetText_(row.Deleted_Root).toUpperCase() !== "TRUE") return;
        const bid = String(boardIdVal || "").trim();
        if (filterBoardId && bid !== filterBoardId) return;
        const opId = normalizeSheetText_(row.Delete_Op_ID);
        const cascade = (opId && cascadeByOp[opId]) || { topics: 0, posts: 0, comments: 0 };
        const item = {
            opId: opId,
            kind: kind,
            id: String(idVal || "").trim(),
            boardId: bid,
            boardName: boardNameMap[bid] || "",
            title: normalizeSheetText_(titleVal),
            authorName: normalizeSheetText_(authorNameVal),
            deletedAt: normalizeSheetText_(row.Deleted_At),
            deletedBy: normalizeSheetText_(row.Deleted_By),
            deletedByLabel: describeDeleter(row.Deleted_By),
            cascadeCount: opId ? (cascadeCountByOp[opId] || 0) : 0,
            cascade: { topics: cascade.topics, posts: cascade.posts, comments: cascade.comments },
            hasFiles: Boolean(opId && hasFilesByOp[opId])
        };
        // [v1.7.4] 내용 미리보기(글: 본문 앞부분·첨부 종류·썸네일·링크 제목, 댓글: 댓글 앞부분·글 제목)
        if (kind === "post") {
            item.preview = buildTrashPreviewText_(row.Content, TRASH_PREVIEW_MAX_LEN);
            const fid = normalizeSheetText_(row.File_ID);
            const mime = normalizeSheetText_(row.File_MimeType).toLowerCase();
            item.fileKind = describeTrashFileKind_(fid, mime);
            // 사진·영상이면 화면이 게시판 카드와 같은 방식으로 썸네일 주소를 만든다(교사는 파일 주인이라 공유가 꺼져도 보임).
            if (fid && (item.fileKind === "image" || item.fileKind === "video")) {
                item.fileId = fid;
            }
            item.linkTitle = buildTrashPreviewText_(row.Link_Title, 80);
            if (!item.linkTitle && normalizeSheetText_(row.Link_URL)) {
                item.linkTitle = buildTrashPreviewText_(row.Link_URL, 80);
            }
        } else if (kind === "comment") {
            item.preview = buildTrashPreviewText_(row.Comment_Content, TRASH_PREVIEW_MAX_LEN);
            item.postTitle = postNameMap[String(row.Post_ID || "").trim()] || "";
        }
        items.push(item);
    };

    for (let i = 0; i < bRows.length; i++) {
        pushRootItem("board", bRows[i], bRows[i].Board_ID, bRows[i].Board_ID, bRows[i].Board_Name, "");
    }
    for (let i = 0; i < tRows.length; i++) {
        pushRootItem("topic", tRows[i], normalizeSheetText_(tRows[i].Topic_Name), tRows[i].Board_ID, tRows[i].Topic_Name, "");
    }
    for (let i = 0; i < pRows.length; i++) {
        pushRootItem("post", pRows[i], pRows[i].Post_ID, pRows[i].Board_ID, pRows[i].Name, pRows[i].Author_Name);
    }
    for (let i = 0; i < cRows.length; i++) {
        pushRootItem("comment", cRows[i], cRows[i].Comment_ID, cRows[i].Board_ID, cRows[i].Comment_Content, cRows[i].Commenter_Name);
    }

    items.sort(function (a, b) {
        const ta = new Date(a.deletedAt).getTime() || 0;
        const tb = new Date(b.deletedAt).getTime() || 0;
        return tb - ta;
    });

    return JSONResponse_({ success: true, items: items });
}

/**
 * [v1.7.4] 휴지통 복구 공용: 잠금 안에서 4개 시트를 한 번 읽는다.
 */
function readTrashRestoreContext_() {
    const readSheet = function (sheet) {
        if (!sheet || sheet.getLastRow() <= 1) return { sheet: sheet, headers: [], values: [] };
        const vals = sheet.getDataRange().getValues();
        return { sheet: sheet, headers: vals[0] || [], values: vals };
    };
    return {
        b: readSheet(getSheet_("Boards")),
        t: readSheet(getSheet_("Topics")),
        p: readSheet(contentSheet_("Posts", CONTENT_ALL_BOARDS_)),
        c: readSheet(contentSheet_("Comments", CONTENT_ALL_BOARDS_))
    };
}

/**
 * [v1.7.4] 휴지통 복구 공용: opId 하나를 복구할 수 있는지 살피고 바꿀 행을 고른다(시트는 건드리지 않음).
 * 반환: { error: { success:false, code, message }, parent?: "board"|"post" } 또는 { plan }
 */
function planTrashRestoreOp_(ctx, targetOpId) {
    const bData = ctx.b;
    const tData = ctx.t;
    const pData = ctx.p;
    const cData = ctx.c;
    const plan = {
        opId: targetOpId,
        bRows: [], tRows: [], pRows: [], cRows: [],
        restoredBoards: [],
        affectedBoardIds: [],
        shareTargets: []
    };
    const affectedBoardIdSet = {};

    const activeBoardIds = {};
    const restoringBoardIds = {};
    if (bData.values.length > 1) {
        const idIdx = bData.headers.indexOf("Board_ID");
        const pwIdx = bData.headers.indexOf("Board_Password");
        const stIdx = bData.headers.indexOf("Status");
        const opIdx = bData.headers.indexOf("Delete_Op_ID");
        const coverIdx = bData.headers.indexOf("Board_Cover");
        const coverUploadsIdx = bData.headers.indexOf("Board_Cover_File_IDs");
        for (let i = 1; i < bData.values.length; i++) {
            const bid = idIdx !== -1 ? String(bData.values[i][idIdx]).trim() : "";
            const isDel = stIdx !== -1 && isRowDeleted_(bData.values[i][stIdx]);
            if (!isDel) {
                if (bid) activeBoardIds[bid] = true;
            } else if (opIdx !== -1 && normalizeSheetText_(bData.values[i][opIdx]) === targetOpId) {
                plan.bRows.push(i + 1);
                // [v1.7.0] 복구할 프로젝트의 대표 이미지(지정값이 파일 ID일 때, 올린 대표 이미지 목록)
                if (coverIdx !== -1) {
                    const cover = normalizeBoardCoverSetting_(bData.values[i][coverIdx]);
                    if (cover !== "auto" && cover !== "none") plan.shareTargets.push(cover);
                }
                if (coverUploadsIdx !== -1) {
                    const ups = parseCoverUploadIdList_(bData.values[i][coverUploadsIdx]);
                    for (let u = 0; u < ups.length; u++) plan.shareTargets.push(ups[u]);
                }
                if (bid) {
                    restoringBoardIds[bid] = true;
                    affectedBoardIdSet[bid] = true;
                    plan.restoredBoards.push({
                        boardId: bid,
                        password: pwIdx !== -1 ? normalizeSheetText_(bData.values[i][pwIdx]) : ""
                    });
                }
            }
        }
    }

    const activeTopicsKeySet = {};
    const tRestoreItems = [];
    if (tData.values.length > 1) {
        const bIdx = tData.headers.indexOf("Board_ID");
        const nIdx = tData.headers.indexOf("Topic_Name");
        const stIdx = tData.headers.indexOf("Status");
        const opIdx = tData.headers.indexOf("Delete_Op_ID");
        for (let i = 1; i < tData.values.length; i++) {
            const bid = bIdx !== -1 ? String(tData.values[i][bIdx]).trim() : "";
            const tName = nIdx !== -1 ? normalizeSheetText_(tData.values[i][nIdx]) : "";
            const isDel = stIdx !== -1 && isRowDeleted_(tData.values[i][stIdx]);
            if (!isDel) {
                if (bid) activeTopicsKeySet[bid + "\n" + tName] = true;
            } else if (opIdx !== -1 && normalizeSheetText_(tData.values[i][opIdx]) === targetOpId) {
                plan.tRows.push(i + 1);
                tRestoreItems.push({ boardId: bid, topicName: tName });
                if (bid) affectedBoardIdSet[bid] = true;
            }
        }
    }

    const activePostIds = {};
    const restoringPostIds = {};
    const pRestoreItems = [];
    if (pData.values.length > 1) {
        const bIdx = pData.headers.indexOf("Board_ID");
        const idIdx = pData.headers.indexOf("Post_ID");
        const stIdx = pData.headers.indexOf("Status");
        const opIdx = pData.headers.indexOf("Delete_Op_ID");
        const fileIdx = pData.headers.indexOf("File_ID");
        for (let i = 1; i < pData.values.length; i++) {
            const bid = bIdx !== -1 ? String(pData.values[i][bIdx]).trim() : "";
            const pid = idIdx !== -1 ? String(pData.values[i][idIdx]).trim() : "";
            const isDel = stIdx !== -1 && isRowDeleted_(pData.values[i][stIdx]);
            if (!isDel) {
                if (pid) activePostIds[pid] = true;
            } else if (opIdx !== -1 && normalizeSheetText_(pData.values[i][opIdx]) === targetOpId) {
                plan.pRows.push(i + 1);
                // [v1.7.0] 복구할 글의 지금 첨부만 다시 켠다(Replaced_File_IDs는 켜지 않음)
                if (fileIdx !== -1) plan.shareTargets.push(pData.values[i][fileIdx]);
                pRestoreItems.push({ boardId: bid, postId: pid });
                if (pid) restoringPostIds[pid] = true;
                if (bid) affectedBoardIdSet[bid] = true;
            }
        }
    }

    const cRestoreItems = [];
    if (cData.values.length > 1) {
        const bIdx = cData.headers.indexOf("Board_ID");
        const pIdx = cData.headers.indexOf("Post_ID");
        const stIdx = cData.headers.indexOf("Status");
        const opIdx = cData.headers.indexOf("Delete_Op_ID");
        for (let i = 1; i < cData.values.length; i++) {
            const isDel = stIdx !== -1 && isRowDeleted_(cData.values[i][stIdx]);
            if (isDel && opIdx !== -1 && normalizeSheetText_(cData.values[i][opIdx]) === targetOpId) {
                const bid = bIdx !== -1 ? String(cData.values[i][bIdx]).trim() : "";
                const pid = pIdx !== -1 ? String(cData.values[i][pIdx]).trim() : "";
                plan.cRows.push(i + 1);
                cRestoreItems.push({ boardId: bid, postId: pid });
                if (bid) affectedBoardIdSet[bid] = true;
            }
        }
    }

    const totalFound = plan.bRows.length + plan.tRows.length + plan.pRows.length + plan.cRows.length;
    if (totalFound === 0) {
        return { error: { success: false, code: "NOT_FOUND", message: "휴지통에서 해당 항목을 찾을 수 없습니다." } };
    }

    // 부모 활성 여부 검사 (PARENT_DELETED)
    const boardParentError = { success: false, code: "PARENT_DELETED", message: "상위 프로젝트가 삭제된 상태입니다. 프로젝트를 먼저 복구해 주세요." };
    for (let i = 0; i < tRestoreItems.length; i++) {
        const bid = tRestoreItems[i].boardId;
        if (!activeBoardIds[bid] && !restoringBoardIds[bid]) return { error: boardParentError, parent: "board" };
    }
    for (let i = 0; i < pRestoreItems.length; i++) {
        const bid = pRestoreItems[i].boardId;
        if (!activeBoardIds[bid] && !restoringBoardIds[bid]) return { error: boardParentError, parent: "board" };
    }
    for (let i = 0; i < cRestoreItems.length; i++) {
        const bid = cRestoreItems[i].boardId;
        const pid = cRestoreItems[i].postId;
        if (bid && !activeBoardIds[bid] && !restoringBoardIds[bid]) return { error: boardParentError, parent: "board" };
        if (pid && !activePostIds[pid] && !restoringPostIds[pid]) {
            return { error: { success: false, code: "PARENT_DELETED", message: "상위 게시글이 삭제된 상태입니다. 게시글을 먼저 복구해 주세요." }, parent: "post" };
        }
    }

    // 주제 이름 충돌 검사 (CONFLICT)
    for (let i = 0; i < tRestoreItems.length; i++) {
        const key = tRestoreItems[i].boardId + "\n" + tRestoreItems[i].topicName;
        if (activeTopicsKeySet[key]) {
            return { error: { success: false, code: "CONFLICT", message: "같은 이름의 활성 주제가 이미 존재합니다." } };
        }
    }

    plan.affectedBoardIds = Object.keys(affectedBoardIdSet);
    return { plan: plan };
}

/**
 * [v1.7.4] 휴지통 복구 공용: 고른 행을 Active로 되돌리고, 읽어 둔 값(ctx)도 같이 바꿔 다음 항목 검사에 반영한다.
 * acc: { restoredCount, restoredBoards, affectedBoardIdSet, shareTargets }
 */
function applyTrashRestorePlan_(ctx, plan, acc) {
    const markInMemory = function (data, rows) {
        const stIdx = data.headers.indexOf("Status");
        const opIdx = data.headers.indexOf("Delete_Op_ID");
        for (let i = 0; i < rows.length; i++) {
            const row = data.values[rows[i] - 1];
            if (!row) continue;
            if (stIdx !== -1) row[stIdx] = "Active";
            if (opIdx !== -1) row[opIdx] = "";
        }
    };
    let count = 0;
    count += restoreRowsFromTrash_(ctx.b.sheet, plan.bRows);
    count += restoreRowsFromTrash_(ctx.t.sheet, plan.tRows);
    count += restoreRowsFromTrash_(ctx.p.sheet, plan.pRows);
    count += restoreRowsFromTrash_(ctx.c.sheet, plan.cRows);
    markInMemory(ctx.b, plan.bRows);
    markInMemory(ctx.t, plan.tRows);
    markInMemory(ctx.p, plan.pRows);
    markInMemory(ctx.c, plan.cRows);

    acc.restoredCount += count;
    for (let i = 0; i < plan.restoredBoards.length; i++) acc.restoredBoards.push(plan.restoredBoards[i]);
    for (let i = 0; i < plan.affectedBoardIds.length; i++) acc.affectedBoardIdSet[plan.affectedBoardIds[i]] = true;
    for (let i = 0; i < plan.shareTargets.length; i++) acc.shareTargets.push(plan.shareTargets[i]);
    return count;
}

function createTrashRestoreAcc_() {
    return { restoredCount: 0, restoredBoards: [], affectedBoardIdSet: {}, shareTargets: [], shareActiveRefs: null };
}

/** [v1.7.4] 잠금 안: 시트 반영 뒤 캐시·버전 무효화와 다시 켤 첨부의 활성 참조 판정. */
function finishTrashRestoreInLock_(acc) {
    SpreadsheetApp.flush();
    if (acc.restoredBoards.length > 0) {
        invalidateBoardsMetaCache_();
        bumpLobbyVersion_();
    }
    const affectedBoards = Object.keys(acc.affectedBoardIdSet);
    for (let i = 0; i < affectedBoards.length; i++) {
        bumpBoardVersion_(affectedBoards[i]);
    }
    invalidateTopicsMetaCache_();
    invalidatePostsMetaCache_();
    clearCache_();
    // [v1.7.0] 다시 켤 대상의 활성 참조 판정(Drive 호출은 잠금 밖에서)
    acc.shareActiveRefs = judgeActiveRefsForShare_(acc.shareTargets);
}

/** [v1.7.4] 잠금 밖: 보드 암호 세대 동기화(중첩 잠금 방지)와 첨부 공유 다시 켜기. 반환: 공유 처리 결과 */
function finishTrashRestoreAfterLock_(acc, queueOpId) {
    for (let i = 0; i < acc.restoredBoards.length; i++) {
        syncSecretGeneration_("BOARD_" + acc.restoredBoards[i].boardId, acc.restoredBoards[i].password);
        invalidateBoardGenCache_(acc.restoredBoards[i].boardId);
    }
    return reshareDriveFiles_(acc.shareTargets, {
        boardId: acc.restoredBoards.length > 0 ? acc.restoredBoards[0].boardId : (Object.keys(acc.affectedBoardIdSet)[0] || ""),
        opId: queueOpId,
        activeRefs: acc.shareActiveRefs
    });
}

/**
 * [2026-11-27] M3 휴지통 복구 (관리자 전용, restoreTrash).
 * 같은 Delete_Op_ID의 모든 행을 Active로 되돌린다. 부모 삭제 시 PARENT_DELETED, 주제 중복 시 CONFLICT.
 * [v1.7.4] 검사·반영을 공용 함수로 나눴다(restoreTrashBatch와 같은 규칙). 동작은 그대로.
 */
function handleRestoreTrash_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const targetOpId = normalizeSheetText_(data && data.opId);
    if (!targetOpId) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "복구할 항목을 찾을 수 없습니다." });
    }

    const acc = createTrashRestoreAcc_();
    const lockRes = withScriptAndCommentLock_(function () {
        const ctx = readTrashRestoreContext_();
        const checked = planTrashRestoreOp_(ctx, targetOpId);
        if (checked.error) return JSONResponse_(checked.error);
        applyTrashRestorePlan_(ctx, checked.plan, acc);
        finishTrashRestoreInLock_(acc);
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    const shareResult = finishTrashRestoreAfterLock_(acc, targetOpId);
    return JSONResponse_(appendDriveShareWarning_({ success: true, restored: acc.restoredCount }, shareResult));
}

/** [v1.7.4] 한 번에 복구할 수 있는 휴지통 항목 수 */
const TRASH_RESTORE_BATCH_MAX = 50;

/**
 * [v1.7.4] 휴지통 여러 항목 복구 (관리자 전용, restoreTrashBatch).
 * data.opIds: 복구할 Delete_Op_ID 배열(최대 TRASH_RESTORE_BATCH_MAX개).
 * 프로젝트 → 주제 → 글 → 댓글 순서로 복구해, 함께 고른 상위 항목이 먼저 살아나게 한다.
 * 항목마다 restoreTrash와 같은 검사(PARENT_DELETED·CONFLICT·NOT_FOUND)를 하고, 실패한 항목은 건너뛴다.
 * 응답: { success, total, restoredOps, failedOps, restored(행 수), results: [{ opId, success, restored | code, message, parent? }],
 *         driveWarning?, failedFileIds?, driveQueued? }
 */
function handleRestoreTrashBatch_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const rawIds = data && Array.isArray(data.opIds) ? data.opIds : null;
    if (!rawIds) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "복구할 항목을 골라 주세요." });
    }
    const opIds = [];
    const seen = {};
    for (let i = 0; i < rawIds.length; i++) {
        const id = normalizeSheetText_(rawIds[i]);
        if (!id || seen[id]) continue;
        seen[id] = true;
        opIds.push(id);
    }
    if (opIds.length === 0) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "복구할 항목을 골라 주세요." });
    }
    if (opIds.length > TRASH_RESTORE_BATCH_MAX) {
        return JSONResponse_({
            success: false,
            code: "INVALID_INPUT",
            message: "한 번에 " + TRASH_RESTORE_BATCH_MAX + "개까지 복구할 수 있어요."
        });
    }

    const acc = createTrashRestoreAcc_();
    const resultById = {};
    const restoredOpIds = [];
    const lockRes = withScriptAndCommentLock_(function () {
        const ctx = readTrashRestoreContext_();

        // 상위 항목부터: 프로젝트(0) → 주제(1) → 글(2) → 댓글(3), 못 찾으면 맨 뒤(4)
        const rank = {};
        const scanRank = function (d, r) {
            if (d.values.length <= 1) return;
            const stIdx = d.headers.indexOf("Status");
            const opIdx = d.headers.indexOf("Delete_Op_ID");
            if (stIdx === -1 || opIdx === -1) return;
            for (let i = 1; i < d.values.length; i++) {
                if (!isRowDeleted_(d.values[i][stIdx])) continue;
                const op = normalizeSheetText_(d.values[i][opIdx]);
                if (op && seen[op] && (rank[op] === undefined || rank[op] > r)) rank[op] = r;
            }
        };
        scanRank(ctx.b, 0);
        scanRank(ctx.t, 1);
        scanRank(ctx.p, 2);
        scanRank(ctx.c, 3);
        const ordered = opIds.map(function (id, idx) {
            return { id: id, idx: idx, r: rank[id] === undefined ? 4 : rank[id] };
        }).sort(function (a, b) { return a.r - b.r || a.idx - b.idx; });

        for (let k = 0; k < ordered.length; k++) {
            const opId = ordered[k].id;
            const checked = planTrashRestoreOp_(ctx, opId);
            if (checked.error) {
                resultById[opId] = { opId: opId, success: false, code: checked.error.code, message: checked.error.message };
                if (checked.parent) resultById[opId].parent = checked.parent;
                continue;
            }
            const count = applyTrashRestorePlan_(ctx, checked.plan, acc);
            resultById[opId] = { opId: opId, success: true, restored: count };
            restoredOpIds.push(opId);
        }

        if (restoredOpIds.length > 0) {
            finishTrashRestoreInLock_(acc);
        }
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    const results = opIds.map(function (id) { return resultById[id]; });
    const response = {
        success: true,
        total: opIds.length,
        restoredOps: restoredOpIds.length,
        failedOps: opIds.length - restoredOpIds.length,
        restored: acc.restoredCount,
        results: results
    };
    if (restoredOpIds.length === 0) {
        return JSONResponse_(response);
    }
    const queueOpId = restoredOpIds.length === 1
        ? restoredOpIds[0]
        : restoredOpIds[0] + " 외 " + (restoredOpIds.length - 1) + "개";
    const shareResult = finishTrashRestoreAfterLock_(acc, queueOpId);
    return JSONResponse_(appendDriveShareWarning_(response, shareResult));
}

/**
 * 지정된 opId 목록에 속하는 Deleted 행들을 영구 삭제하고 Drive 첨부 파일 및 관련 Reactions를 정리한다.
 * (purgeTrash, emptyTrash, 자동 정리 트리거 공용)
 */
function purgeTrashOpsInternal_(opIds) {
    const opIdSet = {};
    let opCount = 0;
    for (let i = 0; i < opIds.length; i++) {
        const id = normalizeSheetText_(opIds[i]);
        if (id && !opIdSet[id]) {
            opIdSet[id] = true;
            opCount++;
        }
    }
    if (opCount === 0) {
        return { ok: true, purgedRows: 0, trashedFiles: 0, failedFileIds: [], unshare: null };
    }

    let purgedRows = 0;
    const fileIdsToTrash = [];
    const purgedBoardIds = [];
    const purgedPostIds = [];
    const affectedBoardIdSet = {};

    const lockRes = withScriptAndCommentLock_(function () {
        const sheetConfigs = [
            { name: "Comments", isPost: false, isBoard: false },
            { name: "Posts", isPost: true, isBoard: false },
            { name: "Topics", isPost: false, isBoard: false },
            { name: "Boards", isPost: false, isBoard: true }
        ];

        for (let s = 0; s < sheetConfigs.length; s++) {
            const cfg = sheetConfigs[s];
            const sheet = contentKindOfSheetName_(cfg.name) ? contentSheet_(cfg.name, CONTENT_ALL_BOARDS_) : getSheet_(cfg.name);
            if (!sheet || sheet.getLastRow() <= 1) continue;
            const values = sheet.getDataRange().getValues();
            const headers = values[0] || [];
            const stIdx = headers.indexOf("Status");
            const opIdx = headers.indexOf("Delete_Op_ID");
            const bIdx = headers.indexOf("Board_ID");
            const pIdIdx = cfg.isPost ? headers.indexOf("Post_ID") : -1;
            // [v1.11.0] 댓글 하트는 Reactions의 Post_ID 칸에 댓글 ID로 저장되므로 영구 삭제한 댓글 ID도 함께 모은다.
            const cIdIdx = cfg.name === "Comments" ? headers.indexOf("Comment_ID") : -1;
            const fIdx = cfg.isPost ? headers.indexOf("File_ID") : -1;
            const repIdx = cfg.isPost ? headers.indexOf("Replaced_File_IDs") : -1;
            const coverUploadsIdx = cfg.isBoard ? headers.indexOf("Board_Cover_File_IDs") : -1;
            if (stIdx === -1 || opIdx === -1) continue;

            const rowsToDelete = [];
            for (let i = 1; i < values.length; i++) {
                if (!isRowDeleted_(values[i][stIdx])) continue;
                const rowOp = normalizeSheetText_(values[i][opIdx]);
                if (!opIdSet[rowOp]) continue;
                rowsToDelete.push(i + 1);
                if (bIdx !== -1) {
                    const bid = String(values[i][bIdx]).trim();
                    if (bid) {
                        affectedBoardIdSet[bid] = true;
                        if (cfg.isBoard) purgedBoardIds.push(bid);
                    }
                }
                if (pIdIdx !== -1) {
                    const pid = String(values[i][pIdIdx]).trim();
                    if (pid) purgedPostIds.push(pid);
                }
                if (cIdIdx !== -1) {
                    const cid = String(values[i][cIdIdx]).trim();
                    if (cid) purgedPostIds.push(cid);
                }
                if (fIdx !== -1) {
                    const fid = normalizeSheetText_(values[i][fIdx]);
                    if (fid && fileIdsToTrash.indexOf(fid) === -1) fileIdsToTrash.push(fid);
                }
                if (repIdx !== -1) {
                    const repRaw = normalizeSheetText_(values[i][repIdx]);
                    if (repRaw) {
                        const repParts = repRaw.split(",");
                        for (let r = 0; r < repParts.length; r++) {
                            const rfid = String(repParts[r] || "").trim();
                            if (rfid && fileIdsToTrash.indexOf(rfid) === -1) {
                                fileIdsToTrash.push(rfid);
                            }
                        }
                    }
                }
                if (coverUploadsIdx !== -1) {
                    const upIds = parseCoverUploadIdList_(values[i][coverUploadsIdx]);
                    for (let r = 0; r < upIds.length; r++) {
                        if (upIds[r] && fileIdsToTrash.indexOf(upIds[r]) === -1) {
                            fileIdsToTrash.push(upIds[r]);
                        }
                    }
                }
            }
            if (rowsToDelete.length > 0) {
                deleteRowsInBulk_(sheet, rowsToDelete);
                purgedRows += rowsToDelete.length;
            }
        }

        // 영구 삭제된 글·댓글·보드의 Reactions 행 정리(글 좋아요와 댓글 하트)
        if (purgedPostIds.length > 0 || purgedBoardIds.length > 0) {
            const rSheet = contentSheet_("Reactions", CONTENT_ALL_BOARDS_);
            if (rSheet && rSheet.getLastRow() > 1) {
                const purgedPostSet = {};
                for (let i = 0; i < purgedPostIds.length; i++) purgedPostSet[purgedPostIds[i]] = true;
                const purgedBoardSetForReact = {};
                for (let i = 0; i < purgedBoardIds.length; i++) purgedBoardSetForReact[purgedBoardIds[i]] = true;
                const rValues = rSheet.getDataRange().getValues();
                const rHeaders = rValues[0] || [];
                const rPostIdx = rHeaders.indexOf("Post_ID");
                const rBoardIdx = rHeaders.indexOf("Board_ID");
                const rRowsToDelete = [];
                for (let i = 1; i < rValues.length; i++) {
                    const matchPost = rPostIdx !== -1 && Boolean(purgedPostSet[String(rValues[i][rPostIdx]).trim()]);
                    const matchBoard = rBoardIdx !== -1 && Boolean(purgedBoardSetForReact[String(rValues[i][rBoardIdx]).trim()]);
                    if (matchPost || matchBoard) {
                        rRowsToDelete.push(i + 1);
                    }
                }
                deleteRowsInBulk_(rSheet, rRowsToDelete);
            }
        }

        // 영구 삭제된 보드의 Board_Permissions 행 정리
        if (purgedBoardIds.length > 0) {
            const purgedBoardSet = {};
            for (let i = 0; i < purgedBoardIds.length; i++) purgedBoardSet[purgedBoardIds[i]] = true;
            const permSheet = getSheet_("Board_Permissions");
            if (permSheet && permSheet.getLastRow() > 1) {
                const pValues = permSheet.getDataRange().getValues();
                const pbIdx = (pValues[0] || []).indexOf("Board_ID");
                if (pbIdx !== -1) {
                    const permRowsToDelete = [];
                    for (let i = 1; i < pValues.length; i++) {
                        if (purgedBoardSet[String(pValues[i][pbIdx]).trim()]) {
                            permRowsToDelete.push(i + 1);
                        }
                    }
                    deleteRowsInBulk_(permSheet, permRowsToDelete);
                }
            }
        }

        SpreadsheetApp.flush();
        const postCommitSteps = [];
        if (purgedBoardIds.length > 0) {
            postCommitSteps.push(
                function () { invalidateBoardsMetaCache_(); },
                function () { invalidateBoardPermissionsCache_(); },
                function () { bumpLobbyVersion_(); }
            );
        }
        const affectedBoards = Object.keys(affectedBoardIdSet);
        for (let i = 0; i < affectedBoards.length; i++) {
            const bid = affectedBoards[i];
            postCommitSteps.push(function () { bumpBoardVersion_(bid); });
        }
        if (purgedRows > 0) {
            postCommitSteps.push(
                function () { invalidateTopicsMetaCache_(); },
                function () { invalidatePostsMetaCache_(); },
                function () { clearCache_(); }
            );
        }
        runBestEffortCacheSteps_("purgeTrash 커밋 후 캐시·버전 무효화", postCommitSteps);
        return null;
    });

    if (lockRes) {
        return { ok: false, errorResponse: lockRes };
    }

    // [v1.7.0] Drive 휴지통으로 옮기기 전에 공유부터 끈다. 휴지통에 든 파일도 링크로 열릴 수 있고,
    // 옮기기에 실패해도 링크는 닫혀 있게 하려는 것. 다른 활성 글·대표 이미지가 쓰는 파일은 건너뛴다.
    // 한 번에 처리할 수를 넘거나 실패한 것은 대기 목록(밀린 첨부파일 공유 정리)으로 넘긴다.
    const opIdList = Object.keys(opIdSet);
    const unshare = fileIdsToTrash.length > 0
        ? unshareDriveFilesIfUnused_(fileIdsToTrash, {
            opId: opIdList.length === 1 ? opIdList[0] : "purge",
            maxFiles: DRIVE_SHARE_PURGE_MAX_FILES,
            budgetMs: DRIVE_SHARE_PURGE_BUDGET_MS
        })
        : null;

    // 잠금 해제 후 Drive 첨부 파일 휴지통 이동
    // [v1.6.7] 옮기지 못한 파일 ID를 모아 돌려준다. 시트 행은 이미 지웠으므로 영구 삭제 자체는 성공으로 둔다.
    let trashedFiles = 0;
    let keptFiles = 0;
    const failedFileIds = [];
    for (let i = 0; i < fileIdsToTrash.length; i++) {
        const age = fileAgeVsSheet_(fileIdsToTrash[i]);
        if (age === "older") {
            keptFiles++;
        } else if (age === "own" && trashDriveFileSafe_(fileIdsToTrash[i])) {
            trashedFiles++;
        } else {
            failedFileIds.push(fileIdsToTrash[i]);
        }
    }
    if (failedFileIds.length > 0) {
        console.warn("영구 삭제 뒤 첨부 파일 " + failedFileIds.length + "개를 Drive 휴지통으로 옮기지 못했습니다: " + failedFileIds.join(","));
    }

    return { ok: true, purgedRows: purgedRows, trashedFiles: trashedFiles, keptFiles: keptFiles, failedFileIds: failedFileIds, unshare: unshare };
}

/**
 * [v1.6.7] 영구 삭제 응답에 Drive 휴지통으로 옮기지 못한 첨부 파일 수(driveWarning)와 ID(failedFileIds)를 붙인다.
 * 실패가 없으면 예전 응답 그대로 둔다.
 */
function appendPurgeDriveWarning_(response, result) {
    const failed = (result && Array.isArray(result.failedFileIds)) ? result.failedFileIds : [];
    if (result && result.keptFiles > 0) response.driveKept = result.keptFiles;
    if (failed.length > 0) {
        response.driveWarning = failed.length;
        response.failedFileIds = failed.slice();
    }
    // [v1.7.0] 공유를 아직 끄지 못한 첨부(실패·대기)가 있으면 따로 알린다.
    const unshareLeft = listUnfinishedShareFileIds_(result && result.unshare);
    if (unshareLeft.length > 0) {
        response.driveShareWarning = unshareLeft.length;
        response.driveShareFileIds = unshareLeft;
        response.driveShareQueued = Boolean(result.unshare && result.unshare.queued);
    }
    return response;
}

/**
 * [2026-11-27] M3 휴지통 단건 영구 삭제 (관리자 전용, purgeTrash).
 */
function handlePurgeTrash_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const targetOpId = normalizeSheetText_(data && data.opId);
    if (!targetOpId) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "삭제할 항목을 찾을 수 없습니다." });
    }

    const result = purgeTrashOpsInternal_([targetOpId]);
    if (!result.ok) {
        return result.errorResponse;
    }
    if (result.purgedRows === 0) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "휴지통에서 해당 항목을 찾을 수 없습니다." });
    }
    return JSONResponse_(appendPurgeDriveWarning_({ success: true, purged: result.purgedRows }, result));
}

/**
 * [2026-11-27] M3 휴지통 비우기 (관리자 전용, emptyTrash).
 * boardId, olderThanDays 조건으로 필터링해 대상 opId들을 영구 삭제한다.
 */
function handleEmptyTrash_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const filterBoardId = String((data && data.boardId) || "").trim();
    const hasAgeFilter = data && data.olderThanDays !== undefined && data.olderThanDays !== null && data.olderThanDays !== "";
    const olderThanDays = hasAgeFilter ? Number(data.olderThanDays) : null;
    const cutoffMs = (hasAgeFilter && !isNaN(olderThanDays))
        ? (Date.now() - Math.max(0, olderThanDays) * 24 * 60 * 60 * 1000)
        : null;

    const opIds = collectTrashOpIdsForPurge_(filterBoardId, cutoffMs, null);
    const result = purgeTrashOpsInternal_(opIds);
    if (!result.ok) {
        return result.errorResponse;
    }
    return JSONResponse_(appendPurgeDriveWarning_({ success: true, purged: result.purgedRows }, result));
}

/**
 * 조건(boardId, cutoffMs, maxOps)에 맞는 휴지통 Delete_Op_ID 목록을 오래된 순으로 수집한다.
 */
function collectTrashOpIdsForPurge_(filterBoardId, cutoffMs, maxOps) {
    const sheetNames = ["Boards", "Topics", "Posts", "Comments"];
    const opCandidates = {};
    for (let s = 0; s < sheetNames.length; s++) {
        const rows = contentKindOfSheetName_(sheetNames[s]) ? readContentRows_(sheetNames[s]) : getSheetDataAsObjects_(getSheet_(sheetNames[s]));
        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            if (!isRowDeleted_(row.Status)) continue;
            if (normalizeSheetText_(row.Deleted_Root).toUpperCase() !== "TRUE") continue;
            const opId = normalizeSheetText_(row.Delete_Op_ID);
            if (!opId) continue;
            const bid = String(row.Board_ID || "").trim();
            if (filterBoardId && bid !== filterBoardId) continue;
            const delMs = new Date(normalizeSheetText_(row.Deleted_At)).getTime();
            if (cutoffMs !== null) {
                if (isNaN(delMs) || delMs > cutoffMs) continue;
            }
            if (opCandidates[opId] === undefined || (!isNaN(delMs) && delMs < opCandidates[opId])) {
                opCandidates[opId] = isNaN(delMs) ? 0 : delMs;
            }
        }
    }

    const sortedOpIds = Object.keys(opCandidates).sort(function (a, b) {
        return opCandidates[a] - opCandidates[b];
    });
    if (typeof maxOps === "number" && maxOps > 0 && sortedOpIds.length > maxOps) {
        return sortedOpIds.slice(0, maxOps);
    }
    return sortedOpIds;
}

/**
 * 휴지통 자동 정리 내부 처리 (보관 기간 초과 항목을 최대 maxOps개 작업까지 영구 삭제).
 */
function runTrashAutoCleanupInternal_(maxOps) {
    const settings = getAppSettings_();
    const rawDays = Number(normalizeSheetText_(settings.Trash_Retention_Days));
    const retentionDays = (!isNaN(rawDays) && rawDays >= 0) ? rawDays : 30;
    const cutoffMs = Date.now() - retentionDays * 24 * 60 * 60 * 1000;
    const limit = (typeof maxOps === "number" && maxOps > 0) ? maxOps : TRASH_CLEANUP_MAX_OPS;

    const allExpired = collectTrashOpIdsForPurge_("", cutoffMs, null);
    const batch = allExpired.slice(0, limit);
    if (batch.length === 0) {
        return { skipped: false, purgedOps: 0, purged: 0, remainingOps: 0 };
    }
    const res = purgeTrashOpsInternal_(batch);
    if (!res.ok) {
        return { skipped: false, purgedOps: 0, purged: 0, remainingOps: allExpired.length };
    }
    return {
        skipped: false,
        purgedOps: batch.length,
        purged: res.purgedRows,
        remainingOps: Math.max(0, allExpired.length - batch.length),
        failedFiles: Array.isArray(res.failedFileIds) ? res.failedFileIds.length : 0,
        unsharePending: listUnfinishedShareFileIds_(res.unshare).length
    };
}

/**
 * [MoaFolio] 메뉴: 휴지통 자동 정리 켜기 (하루 1회 시간 트리거 설치, 중복 설치 방지).
 */
function enableTrashAutoCleanupMenu() {
    const ui = requireSheetUi_();
    const props = PropertiesService.getScriptProperties();
    const storedId = props.getProperty(TRASH_CLEANUP_TRIGGER_ID_KEY);
    const triggers = ScriptApp.getProjectTriggers();

    for (let i = 0; i < triggers.length; i++) {
        const t = triggers[i];
        if (t.getHandlerFunction() === "runTrashAutoCleanup" ||
            (storedId && t.getUniqueId() === storedId)) {
            props.setProperty(TRASH_CLEANUP_TRIGGER_ID_KEY, t.getUniqueId());
            ui.alert("안내", "이미 휴지통 자동 정리 트리거가 켜져 있습니다.", ui.ButtonSet.OK);
            return;
        }
    }

    const trigger = ScriptApp.newTrigger("runTrashAutoCleanup")
        .timeBased()
        .everyDays(1)
        .atHour(3)
        .create();
    props.setProperty(TRASH_CLEANUP_TRIGGER_ID_KEY, trigger.getUniqueId());
    ui.alert("완료", "휴지통 자동 정리가 켜졌습니다. 매일 보관 기간(기본 30일)이 지난 항목을 정리합니다.", ui.ButtonSet.OK);
}

/**
 * [MoaFolio] 메뉴: 휴지통 자동 정리 끄기 (설치된 트리거 및 저장 ID 제거).
 */
function disableTrashAutoCleanupMenu() {
    const ui = requireSheetUi_();
    const props = PropertiesService.getScriptProperties();
    const storedId = props.getProperty(TRASH_CLEANUP_TRIGGER_ID_KEY);
    const triggers = ScriptApp.getProjectTriggers();

    let removed = 0;
    for (let i = 0; i < triggers.length; i++) {
        const t = triggers[i];
        if (t.getHandlerFunction() === "runTrashAutoCleanup" ||
            (storedId && t.getUniqueId() === storedId)) {
            ScriptApp.deleteTrigger(t);
            removed++;
        }
    }
    props.deleteProperty(TRASH_CLEANUP_TRIGGER_ID_KEY);
    ui.alert("완료", removed > 0 ? "휴지통 자동 정리가 꺼졌습니다." : "실행 중인 휴지통 자동 정리 트리거가 없습니다.", ui.ButtonSet.OK);
}

/**
 * 시간 기반 자동 정리 트리거 처리기 (공개 함수).
 * 브라우저(google.script.run)에서 직접 호출되어도 저장된 트리거 ID와 일치하는 이벤트가 아니면 아무 일도 하지 않는다.
 */
function runTrashAutoCleanup(e) {
    const storedId = PropertiesService.getScriptProperties().getProperty(TRASH_CLEANUP_TRIGGER_ID_KEY);
    const eventUid = e && e.triggerUid ? String(e.triggerUid).trim() : "";
    if (!storedId || !eventUid || eventUid !== String(storedId).trim()) {
        return { skipped: true, purged: 0 };
    }
    return runTrashAutoCleanupInternal_(TRASH_CLEANUP_MAX_OPS);
}

// ============================================================
// [v1.7.0] 첨부파일 공유 자동 끄기·다시 켜기
// 글·주제·프로젝트 삭제, 승인 거절, 첨부 교체·제거, 영구 삭제 때 첨부 파일 공유를 끄고(비공개),
// 휴지통 복구 때 다시 켠다(링크가 있는 모든 사용자 · 보기).
// - 잠금 안에서는 시트 변경, 대상 ID 모으기, 활성 참조 판정만 한다. Drive 호출은 잠금을 푼 뒤에 한다.
// - 바꾸기 직전과 직후(10개마다)에 시트의 활성 참조를 다시 읽는다. 그사이 복구·삭제가 끼어들어
//   상태가 뒤집혔으면 바꾸지 않거나 지금 상태 쪽으로 되돌린다(시트가 기준).
// - 한 요청에서 바로 처리하는 수는 20개·20초까지. 남은 것과 실패한 것은 Drive_Share_Pending 시트에 넣고
//   시트 메뉴 "밀린 첨부파일 공유 정리"로 이어서 처리한다(시간 트리거는 만들지 않는다).
// - 이 버전 전에 지운 글·교체된 파일의 공유는 자동으로 바꾸지 않는다(점검 메뉴로 확인).
// ============================================================
const DRIVE_SHARE_SYNC_MAX_FILES = 20;
const DRIVE_SHARE_SYNC_BUDGET_MS = 20 * 1000;
const DRIVE_SHARE_PURGE_MAX_FILES = 60;
const DRIVE_SHARE_PURGE_BUDGET_MS = 60 * 1000;
const DRIVE_SHARE_RECHECK_EVERY = 10;
const DRIVE_SHARE_PENDING_SHEET = "Drive_Share_Pending";
const DRIVE_SHARE_PENDING_HEADERS = ["File_ID", "Desired", "Board_ID", "Op_ID", "Updated_At", "Last_Error"];
const DRIVE_SHARE_PENDING_BUDGET_MS = 4 * 60 * 1000;
const DRIVE_SHARE_PRIVATE = "PRIVATE";
const DRIVE_SHARE_VIEW = "VIEW";

/** 첨부 파일 ID로 쓸 수 있는 값만 돌려준다. 빈 값, auto·none·local_temp, ID 모양이 아닌 값은 빈 글자. */
function normalizeShareFileId_(raw) {
    const text = normalizeSheetText_(raw);
    if (!text) return "";
    const lower = text.toLowerCase();
    if (lower === "auto" || lower === "none" || lower === "local_temp") return "";
    return /^[A-Za-z0-9_-]{2,200}$/.test(text) ? text : "";
}

/** 첨부 파일 ID 목록을 정리한다(ID 모양만, 같은 ID는 한 번만, 순서 유지). */
function uniqueShareFileIds_(list) {
    const out = [];
    const seen = {};
    const src = Array.isArray(list) ? list : [];
    for (let i = 0; i < src.length; i++) {
        const id = normalizeShareFileId_(src[i]);
        if (id && !seen[id]) {
            seen[id] = true;
            out.push(id);
        }
    }
    return out;
}

/**
 * 지금 활성인 첨부 참조를 모은다.
 * 활성 글의 File_ID, 활성 프로젝트의 Board_Cover(ID 모양일 때)와 Board_Cover_File_IDs.
 * 반환: { [fileId]: true }
 */
function collectActiveFileIdRefs_() {
    const refs = {};
    const add = function (raw) {
        const id = normalizeShareFileId_(raw);
        if (id) refs[id] = true;
    };
    const pSheet = contentSheet_("Posts", CONTENT_ALL_BOARDS_);
    if (pSheet && pSheet.getLastRow() > 1) {
        const values = pSheet.getDataRange().getValues();
        const headers = values[0] || [];
        const fIdx = headers.indexOf("File_ID");
        const stIdx = headers.indexOf("Status");
        if (fIdx !== -1) {
            for (let i = 1; i < values.length; i++) {
                if (stIdx !== -1 && isRowDeleted_(values[i][stIdx])) continue;
                add(values[i][fIdx]);
            }
        }
    }
    const bSheet = getSheet_("Boards");
    if (bSheet && bSheet.getLastRow() > 1) {
        const values = bSheet.getDataRange().getValues();
        const headers = values[0] || [];
        const coverIdx = headers.indexOf("Board_Cover");
        const uploadsIdx = headers.indexOf("Board_Cover_File_IDs");
        const stIdx = headers.indexOf("Status");
        for (let i = 1; i < values.length; i++) {
            if (stIdx !== -1 && isRowDeleted_(values[i][stIdx])) continue;
            if (coverIdx !== -1) {
                const cover = normalizeBoardCoverSetting_(values[i][coverIdx]);
                if (cover !== "auto" && cover !== "none") add(cover);
            }
            if (uploadsIdx !== -1) {
                const uploads = parseCoverUploadIdList_(values[i][uploadsIdx]);
                for (let r = 0; r < uploads.length; r++) add(uploads[r]);
            }
        }
    }
    return refs;
}

/** 활성 참조를 읽되, 읽지 못하면 null(판정 못 함). */
function readActiveFileIdRefsSafe_() {
    try {
        return collectActiveFileIdRefs_();
    } catch (e) {
        console.warn("첨부 활성 참조 읽기 실패: ", e);
        return null;
    }
}

// 시트를 '사본 만들기'로 복사하면 두 시트가 같은 첨부 파일을 가리킨다. 사본에서 지워도 원래 시트의 사진이
// 사라지지 않게, 이 시트가 만들어지기 전에 올라온 파일은 공유를 끄지도 휴지통으로 보내지도 않는다.
// 원래 시트를 더 쓰지 않으면 교사가 시트 메뉴에서 이 보호를 풀 수 있다(Settings의 Old_Files_Owner).
let SHEET_CREATED_MS_MEMO_ = null;
let OLD_FILES_OWNED_MEMO_ = null;
let OLDER_FILE_MEMO_ = {};

/** 이 시트가 만들어진 시각(ms). 알 수 없으면 0. */
function getSheetCreatedMs_() {
    if (SHEET_CREATED_MS_MEMO_ !== null) return SHEET_CREATED_MS_MEMO_;
    let ms = 0;
    try {
        const ssId = getSpreadsheet_().getId();
        const props = PropertiesService.getScriptProperties();
        const saved = String(props.getProperty("SHEET_CREATED") || "").split("|");
        if (saved[0] === ssId && Number(saved[1]) > 0) {
            ms = Number(saved[1]);
        } else {
            ms = Number(DriveApp.getFileById(ssId).getDateCreated().getTime()) || 0;
            if (ms > 0) props.setProperty("SHEET_CREATED", ssId + "|" + ms);
        }
    } catch (e) {
        console.warn("시트가 만들어진 때를 읽지 못함: ", e);
        ms = 0;
    }
    SHEET_CREATED_MS_MEMO_ = ms;
    return ms;
}

const FILE_AGE_UNKNOWN_REASON = "파일을 만든 때를 읽지 못해 그대로 두고 대기";

/**
 * 첨부 파일이 이 시트보다 먼저 만들어졌는지.
 * "older": 원래 시트의 첨부(건드리지 않음), "own": 이 시트의 첨부, "unknown": 만든 때를 읽지 못함(건드리지 않고 나중에 다시 시도).
 */
function fileAgeVsSheet_(fileId) {
    const id = String(fileId || "").trim();
    if (!id) return "unknown";
    if (OLDER_FILE_MEMO_[id]) return OLDER_FILE_MEMO_[id];
    try {
        if (OLD_FILES_OWNED_MEMO_ === null) {
            OLD_FILES_OWNED_MEMO_ = normalizeSheetText_(getAppSettings_().Old_Files_Owner) === getSpreadsheet_().getId();
        }
        if (OLD_FILES_OWNED_MEMO_) return "own";
        const sheetMs = getSheetCreatedMs_();
        const fileMs = sheetMs > 0 ? Number(DriveApp.getFileById(id).getDateCreated().getTime()) : 0;
        if (!(fileMs > 0)) return "unknown";
        OLDER_FILE_MEMO_[id] = fileMs < sheetMs ? "older" : "own";
        return OLDER_FILE_MEMO_[id];
    } catch (e) {
        console.warn("첨부 파일을 만든 때를 읽지 못함 (" + id + "): ", e);
        return "unknown";
    }
}

/** Drive 파일 하나의 공유를 바꾼다. makePrivate가 true면 비공개, false면 링크가 있는 모든 사용자 · 보기. */
function setDriveFileSharingState_(fileId, makePrivate) {
    const file = DriveApp.getFileById(fileId);
    if (makePrivate) {
        file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.EDIT); // PRIVATE+NONE은 내 드라이브 파일에서 "액세스가 거부됨"으로 실패한다
    } else {
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    }
}

function shortDriveError_(e) {
    const msg = e && e.message ? String(e.message) : String(e);
    return msg.length > 200 ? msg.slice(0, 200) : msg;
}

/**
 * 공유 끄기·켜기 공통 처리. desired: "PRIVATE"(끄기) 또는 "VIEW"(켜기).
 * 끄기는 활성 참조가 없는 파일만, 켜기는 지금도 활성 참조가 있는 파일만 바꾼다.
 * opts: { boardId, opId, activeRefs(잠금 안에서 판정한 값), maxFiles, budgetMs, recheckEvery, now, queue(기본 true) }
 * 반환: { okIds, skippedIds, failed: [{ fileId, reason }], deferredIds, queued }
 */
function syncDriveFileSharing_(fileIds, desired, opts) {
    const o = opts || {};
    const result = { okIds: [], skippedIds: [], keptIds: [], failed: [], deferredIds: [], queued: false };
    const ids = uniqueShareFileIds_(fileIds);
    if (ids.length === 0) return result;

    const makePrivate = desired === DRIVE_SHARE_PRIVATE;
    const now = typeof o.now === "function" ? o.now : function () { return Date.now(); };
    const maxFiles = (typeof o.maxFiles === "number" && o.maxFiles > 0) ? o.maxFiles : DRIVE_SHARE_SYNC_MAX_FILES;
    const budgetMs = (typeof o.budgetMs === "number" && o.budgetMs > 0) ? o.budgetMs : DRIVE_SHARE_SYNC_BUDGET_MS;
    const every = (typeof o.recheckEvery === "number" && o.recheckEvery > 0) ? o.recheckEvery : DRIVE_SHARE_RECHECK_EVERY;
    const startedAt = now();
    // 잠금 안에서 판정한 값으로 먼저 거른다(끄려는데 활성, 켜려는데 비활성이면 건너뜀).
    const lockRefs = (o.activeRefs && typeof o.activeRefs === "object") ? o.activeRefs : null;
    if (lockRefs) {
        const candidates = [];
        for (let i = 0; i < ids.length; i++) {
            if (Boolean(lockRefs[ids[i]]) === makePrivate) result.skippedIds.push(ids[i]);
            else candidates.push(ids[i]);
        }
        ids.length = 0;
        Array.prototype.push.apply(ids, candidates);
    }
    let refs = null;
    let attempted = 0;
    let index = 0;
    let deferReason = "한 번에 처리할 수를 넘어 대기";

    while (index < ids.length) {
        if (attempted >= maxFiles || now() - startedAt >= budgetMs) break;
        // 바꾸기 직전 확인: 잠금을 푼 뒤 시트를 다시 읽는다(앞 묶음 직후에 읽은 값이 있으면 그것을 쓴다).
        if (!refs) refs = readActiveFileIdRefsSafe_();
        if (!refs) {
            deferReason = "시트를 읽지 못해 대기";
            break;
        }
        const changed = [];
        let inBatch = 0;
        while (index < ids.length && inBatch < every && attempted < maxFiles) {
            if (attempted > 0 && now() - startedAt >= budgetMs) break;
            const fid = ids[index];
            index++;
            inBatch++;
            if (Boolean(refs[fid]) === makePrivate) {
                // 끄려는데 활성 참조가 있거나, 켜려는데 활성 참조가 없으면 건드리지 않는다.
                result.skippedIds.push(fid);
                continue;
            }
            attempted++;
            const age = makePrivate ? fileAgeVsSheet_(fid) : "own";
            if (age === "older") {
                result.keptIds.push(fid);
                continue;
            }
            if (age === "unknown") {
                result.failed.push({ fileId: fid, reason: FILE_AGE_UNKNOWN_REASON });
                continue;
            }
            try {
                setDriveFileSharingState_(fid, makePrivate);
                changed.push(fid);
            } catch (e) {
                result.failed.push({ fileId: fid, reason: shortDriveError_(e) });
            }
        }
        // 바꾼 직후 다시 확인. 그사이 반대 작업(삭제↔복구)이 끝났으면 지금 상태 쪽으로 되돌린다.
        refs = null;
        if (changed.length > 0) {
            const after = readActiveFileIdRefsSafe_();
            refs = after;
            for (let c = 0; c < changed.length; c++) {
                const fid = changed[c];
                if (after && Boolean(after[fid]) === makePrivate) {
                    try {
                        setDriveFileSharingState_(fid, !makePrivate);
                        result.skippedIds.push(fid);
                    } catch (e) {
                        result.failed.push({ fileId: fid, reason: "되돌리기 실패: " + shortDriveError_(e) });
                    }
                } else {
                    result.okIds.push(fid);
                }
            }
        }
    }
    for (; index < ids.length; index++) {
        result.deferredIds.push(ids[index]);
    }

    if (result.failed.length > 0 || result.deferredIds.length > 0) {
        console.warn("첨부 공유 " + (makePrivate ? "끄기" : "켜기") + " 미완료: 실패 " + result.failed.length +
            "개, 대기 " + result.deferredIds.length + "개");
        if (o.queue !== false) {
            const entries = [];
            for (let i = 0; i < result.failed.length; i++) {
                entries.push({ fileId: result.failed[i].fileId, lastError: result.failed[i].reason });
            }
            for (let i = 0; i < result.deferredIds.length; i++) {
                entries.push({ fileId: result.deferredIds[i], lastError: deferReason });
            }
            result.queued = enqueueDriveSharePending_(entries, desired, o.boardId, o.opId);
        }
    }
    return result;
}

/** 예외가 나도 요청을 깨지 않도록 감싼다(시트 쪽 삭제·복구·수정은 이미 끝났다). */
function syncDriveFileSharingSafe_(fileIds, desired, opts) {
    try {
        return syncDriveFileSharing_(fileIds, desired, opts);
    } catch (e) {
        console.error("첨부 공유 처리 중 예외: ", e);
        const ids = uniqueShareFileIds_(fileIds);
        return {
            okIds: [],
            skippedIds: [],
            failed: ids.map(function (id) { return { fileId: id, reason: shortDriveError_(e) }; }),
            deferredIds: [],
            queued: false
        };
    }
}

/** 활성 참조가 없는 첨부 파일의 공유를 끈다(PRIVATE). 함께 쓰는 파일은 건너뛴다. */
function unshareDriveFilesIfUnused_(fileIds, opts) {
    return syncDriveFileSharingSafe_(fileIds, DRIVE_SHARE_PRIVATE, opts);
}

/** 지금도 활성 참조가 있는 첨부 파일만 공유를 다시 켠다(링크가 있는 모든 사용자 · 보기). */
function reshareDriveFiles_(fileIds, opts) {
    return syncDriveFileSharingSafe_(fileIds, DRIVE_SHARE_VIEW, opts);
}

/** 잠금 안에서 부른다. 대상이 있을 때만 활성 참조를 읽고, 읽지 못하면 null(잠금 밖에서 다시 읽음). */
function judgeActiveRefsForShare_(fileIds) {
    if (uniqueShareFileIds_(fileIds).length === 0) return null;
    return readActiveFileIdRefsSafe_();
}

/** 공유 처리 결과 중 끝내지 못한 파일 ID(실패 + 대기). */
function listUnfinishedShareFileIds_(shareResult) {
    const out = [];
    if (!shareResult) return out;
    const failed = Array.isArray(shareResult.failed) ? shareResult.failed : [];
    for (let i = 0; i < failed.length; i++) out.push(failed[i].fileId);
    const deferred = Array.isArray(shareResult.deferredIds) ? shareResult.deferredIds : [];
    for (let i = 0; i < deferred.length; i++) out.push(deferred[i]);
    return out;
}

/**
 * 응답에 끝내지 못한 첨부 파일 수(driveWarning)와 ID(failedFileIds), 대기 목록에 넣었는지(driveQueued)를 붙인다.
 * 다 끝났으면 예전 응답 그대로 둔다.
 */
function appendDriveShareWarning_(response, shareResult) {
    const notDone = listUnfinishedShareFileIds_(shareResult);
    const kept = shareResult && Array.isArray(shareResult.keptIds) ? shareResult.keptIds.length : 0;
    if (kept > 0) response.driveKept = kept;
    if (notDone.length > 0) {
        response.driveWarning = notDone.length;
        response.failedFileIds = notDone;
        response.driveQueued = Boolean(shareResult && shareResult.queued);
    }
    return response;
}

function getDriveSharePendingSheet_(create) {
    const ss = getSpreadsheet_();
    let sheet = ss.getSheetByName(DRIVE_SHARE_PENDING_SHEET);
    if (!sheet && create) sheet = ss.insertSheet(DRIVE_SHARE_PENDING_SHEET);
    if (sheet && create && sheet.getLastRow() === 0) {
        sheet.appendRow(DRIVE_SHARE_PENDING_HEADERS.slice());
    }
    return sheet;
}

/** 대기 목록 줄을 읽는다. 반환: [{ rowIndex, fileId, desired, boardId, opId, updatedAt, lastError }] */
function readDriveSharePendingRows_(sheet) {
    if (!sheet || sheet.getLastRow() <= 1) return [];
    const values = sheet.getDataRange().getValues();
    const headers = values[0] || [];
    const col = {};
    for (let h = 0; h < DRIVE_SHARE_PENDING_HEADERS.length; h++) {
        col[DRIVE_SHARE_PENDING_HEADERS[h]] = headers.indexOf(DRIVE_SHARE_PENDING_HEADERS[h]);
    }
    const cell = function (row, name) {
        return col[name] === -1 ? "" : normalizeSheetText_(row[col[name]]);
    };
    const rows = [];
    for (let i = 1; i < values.length; i++) {
        rows.push({
            rowIndex: i + 1,
            fileId: col.File_ID === -1 ? "" : normalizeShareFileId_(values[i][col.File_ID]),
            desired: cell(values[i], "Desired"),
            boardId: cell(values[i], "Board_ID"),
            opId: cell(values[i], "Op_ID"),
            updatedAt: cell(values[i], "Updated_At"),
            lastError: cell(values[i], "Last_Error")
        });
    }
    return rows;
}

/**
 * 끝내지 못한 파일을 대기 목록(Drive_Share_Pending)에 넣는다. 같은 파일은 한 줄만 두고 새 값으로 바꾼다.
 * 잠금 밖에서 부른다(짧은 잠금을 따로 잡는다). 성공하면 true.
 */
function enqueueDriveSharePending_(entries, desired, boardId, opId) {
    const list = [];
    const seen = {};
    const src = Array.isArray(entries) ? entries : [];
    for (let i = 0; i < src.length; i++) {
        const fid = normalizeShareFileId_(src[i] && src[i].fileId);
        if (fid && !seen[fid]) {
            seen[fid] = true;
            list.push({ fileId: fid, lastError: String((src[i] && src[i].lastError) || "") });
        }
    }
    if (list.length === 0) return true;

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(10000)) {
        console.warn("첨부 공유 대기 목록에 넣지 못함(서버 혼잡): " + list.map(function (e) { return e.fileId; }).join(","));
        return false;
    }
    try {
        const sheet = getDriveSharePendingSheet_(true);
        const rowByFile = {};
        const existing = readDriveSharePendingRows_(sheet);
        for (let i = 0; i < existing.length; i++) {
            if (existing[i].fileId && !rowByFile[existing[i].fileId]) rowByFile[existing[i].fileId] = existing[i].rowIndex;
        }
        const stamp = new Date().toISOString();
        const width = DRIVE_SHARE_PENDING_HEADERS.length;
        for (let i = 0; i < list.length; i++) {
            const e = list[i];
            const row = [
                "'" + e.fileId,
                desired === DRIVE_SHARE_VIEW ? DRIVE_SHARE_VIEW : DRIVE_SHARE_PRIVATE,
                "'" + String(boardId || ""),
                "'" + String(opId || ""),
                "'" + stamp,
                sheetSafeText_(e.lastError.slice(0, 200))
            ];
            if (rowByFile[e.fileId]) {
                sheet.getRange(rowByFile[e.fileId], 1, 1, width).setValues([row]);
            } else {
                sheet.appendRow(row);
                rowByFile[e.fileId] = sheet.getLastRow();
            }
        }
        SpreadsheetApp.flush();
        return true;
    } catch (e) {
        console.error("첨부 공유 대기 목록 기록 실패: ", e);
        return false;
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }
}

/**
 * 대기 목록을 이어서 처리한다(시트 메뉴용). 목록의 desired 대신 지금 시트 상태로 다시 판정한다:
 * 활성 참조가 있으면 켜고, 없으면 끈다. options: { budgetMs, now }
 * 반환: { total, madePrivate, madeShared, failed, remaining, partial, lockBusy }
 */
function runDriveSharePendingInternal_(options) {
    const o = options || {};
    const now = typeof o.now === "function" ? o.now : function () { return Date.now(); };
    const budgetMs = (typeof o.budgetMs === "number" && o.budgetMs > 0) ? o.budgetMs : DRIVE_SHARE_PENDING_BUDGET_MS;
    const every = DRIVE_SHARE_RECHECK_EVERY;
    const startedAt = now();
    const out = { total: 0, madePrivate: 0, madeShared: 0, failed: 0, remaining: 0, partial: false, lockBusy: false };

    // 1) 잠금 안에서 목록만 읽는다.
    let snapshot = [];
    const lock1 = LockService.getScriptLock();
    if (!lock1.tryLock(20000)) {
        out.lockBusy = true;
        return out;
    }
    try {
        snapshot = readDriveSharePendingRows_(getDriveSharePendingSheet_(false));
    } finally {
        try { lock1.releaseLock(); } catch (e) {}
    }
    const snapStamps = {};
    const ids = [];
    for (let i = 0; i < snapshot.length; i++) {
        const r = snapshot[i];
        if (!r.fileId) continue;
        if (!snapStamps[r.fileId]) {
            snapStamps[r.fileId] = {};
            ids.push(r.fileId);
        }
        snapStamps[r.fileId][r.updatedAt] = true;
    }
    out.total = ids.length;
    const hasBlankRows = snapshot.some(function (r) { return !r.fileId; });
    if (ids.length === 0 && !hasBlankRows) return out;

    // 2) 잠금 밖에서 지금 상태에 맞춰 바꾼다. 바꾸기 직전·직후에 다시 확인한다.
    const done = {};
    const errors = {};
    let index = 0;
    let refs = null;
    while (index < ids.length) {
        if (now() - startedAt >= budgetMs) break;
        if (!refs) refs = readActiveFileIdRefsSafe_();
        if (!refs) break;
        const changed = [];
        let inBatch = 0;
        while (index < ids.length && inBatch < every) {
            if (inBatch > 0 && now() - startedAt >= budgetMs) break;
            const fid = ids[index];
            index++;
            inBatch++;
            const makePrivate = !refs[fid];
            const age = makePrivate ? fileAgeVsSheet_(fid) : "own";
            if (age === "older") {
                done[fid] = "KEPT";
                continue;
            }
            if (age === "unknown") {
                errors[fid] = FILE_AGE_UNKNOWN_REASON;
                continue;
            }
            try {
                setDriveFileSharingState_(fid, makePrivate);
                changed.push({ fileId: fid, makePrivate: makePrivate });
            } catch (e) {
                errors[fid] = shortDriveError_(e);
            }
        }
        const after = readActiveFileIdRefsSafe_();
        refs = after;
        for (let c = 0; c < changed.length; c++) {
            const item = changed[c];
            let finalPrivate = item.makePrivate;
            if (after && Boolean(after[item.fileId]) === item.makePrivate) {
                try {
                    setDriveFileSharingState_(item.fileId, !item.makePrivate);
                    finalPrivate = !item.makePrivate;
                } catch (e) {
                    errors[item.fileId] = "되돌리기 실패: " + shortDriveError_(e);
                    continue;
                }
            }
            done[item.fileId] = finalPrivate ? DRIVE_SHARE_PRIVATE : DRIVE_SHARE_VIEW;
        }
    }
    out.partial = index < ids.length;
    Object.keys(done).forEach(function (fid) {
        if (done[fid] === DRIVE_SHARE_PRIVATE) out.madePrivate++;
        else if (done[fid] === "KEPT") out.kept = (out.kept || 0) + 1;
        else out.madeShared++;
    });
    out.failed = Object.keys(errors).length;

    // 3) 잠금 안에서 끝난 줄을 지우고 실패한 줄에는 오류를 적는다. 그사이 새로 들어온 줄(시각이 다름)은 남긴다.
    const lock2 = LockService.getScriptLock();
    if (!lock2.tryLock(20000)) {
        console.warn("밀린 첨부파일 공유 정리: 목록 정리를 다음 실행으로 미룸(서버 혼잡)");
        out.remaining = ids.length;
        return out;
    }
    try {
        const sheet = getDriveSharePendingSheet_(false);
        const current = readDriveSharePendingRows_(sheet);
        const lastErrorCol = sheet && sheet.getLastRow() > 0
            ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].indexOf("Last_Error")
            : -1;
        const rowsToDelete = [];
        let kept = 0;
        for (let i = 0; i < current.length; i++) {
            const r = current[i];
            if (!r.fileId) {
                rowsToDelete.push(r.rowIndex);
                continue;
            }
            const sameAsSnapshot = Boolean(snapStamps[r.fileId] && snapStamps[r.fileId][r.updatedAt]);
            if (done[r.fileId] && sameAsSnapshot) {
                rowsToDelete.push(r.rowIndex);
                continue;
            }
            if (errors[r.fileId] && sameAsSnapshot && lastErrorCol !== -1) {
                sheet.getRange(r.rowIndex, lastErrorCol + 1).setValue(sheetSafeText_(errors[r.fileId]));
            }
            kept++;
        }
        if (rowsToDelete.length > 0) deleteRowsInBulk_(sheet, rowsToDelete);
        SpreadsheetApp.flush();
        out.remaining = kept;
    } catch (e) {
        console.error("밀린 첨부파일 공유 정리: 목록 정리 실패: ", e);
        out.remaining = ids.length - Object.keys(done).length;
    } finally {
        try { lock2.releaseLock(); } catch (e) {}
    }
    return out;
}

/**
 * [MoaFolio] 메뉴: 밀린 첨부파일 공유 정리.
 * Drive_Share_Pending에 남은 파일을 지금 시트 상태에 맞춰 끄거나 켠다(한 번에 약 4분까지, 다시 실행하면 이어서).
 */
function processDriveSharePendingMenu() {
    const ui = requireSheetUi_();
    const title = "밀린 첨부파일 공유 정리";
    const pending = readDriveSharePendingRows_(getDriveSharePendingSheet_(false)).filter(function (r) { return r.fileId; });
    const unique = {};
    pending.forEach(function (r) { unique[r.fileId] = true; });
    const count = Object.keys(unique).length;
    if (count === 0) {
        ui.alert(title, "밀린 첨부파일이 없어요. 정리할 것이 없어요.", ui.ButtonSet.OK);
        return;
    }
    const answer = ui.alert(
        title,
        "공유를 아직 바꾸지 못한 첨부 파일 " + count + "개를 지금 상태에 맞춰 정리해요.\n" +
        "- 휴지통에 있거나 교체된 파일: 공유를 꺼요.\n" +
        "- 지금 글이나 대표 이미지로 쓰는 파일: 공유를 켜요.\n" +
        "파일이 많으면 몇 분 걸릴 수 있어요(한 번에 약 4분까지).",
        ui.ButtonSet.OK_CANCEL
    );
    if (answer !== ui.Button.OK) return;

    const res = runDriveSharePendingInternal_({});
    if (res.lockBusy) {
        ui.alert(title, "서버가 혼잡해요. 잠시 뒤 다시 실행해 주세요.", ui.ButtonSet.OK);
        return;
    }
    const lines = [
        "공유를 끈 파일: " + res.madePrivate + "개",
        "공유를 켠 파일: " + res.madeShared + "개",
        "실패한 파일: " + res.failed + "개",
        "남은 파일: " + res.remaining + "개"
    ];
    if (res.kept) lines.push("원래 시트의 파일이라 그대로 둔 파일: " + res.kept + "개");
    if (res.partial) {
        lines.push("");
        lines.push("시간이 모자라 일부만 정리했어요. 메뉴를 다시 실행하면 이어서 정리해요.");
    } else if (res.remaining > 0) {
        lines.push("");
        lines.push("남은 파일은 '" + DRIVE_SHARE_PENDING_SHEET + "' 탭의 Last_Error 칸에서 까닭을 볼 수 있어요. 메뉴를 다시 실행하면 다시 시도해요.");
    }
    ui.alert(res.partial || res.remaining > 0 ? "일부만 정리했어요" : "정리를 마쳤어요", lines.join("\n"), ui.ButtonSet.OK);
}

/**
 * [2026-11-27] M4 보드별 정책 변경 (관리자 전용, updateBoardPolicy).
 * 전달된 필드(isFrozen, allowComments, allowReactions, requireApproval, theme, cover, requireJoinKey, defaultView, defaultSort)만 갱신한다.
 */
function handleUpdateBoardPolicy_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const boardId = String((data && data.boardId) || "").trim();
    if (!boardId) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }

    let validatedTheme = null;
    if (data && data.theme !== undefined) {
        const themeCheck = validateBoardThemeInput_(data.theme);
        if (!themeCheck.ok) {
            return JSONResponse_({ success: false, code: themeCheck.code, message: themeCheck.message });
        }
        validatedTheme = themeCheck.value;
    }

    // [v1.9.0 UX-10] 처음 보이는 방식·정렬은 보낸 필드만 검증·저장한다.
    let validatedDefaultView = null;
    if (data && data.defaultView !== undefined) {
        const viewCheck = validateBoardDefaultInput_(data.defaultView, ALLOWED_DEFAULT_VIEWS, "보기 방식");
        if (!viewCheck.ok) {
            return JSONResponse_({ success: false, code: viewCheck.code, message: viewCheck.message });
        }
        validatedDefaultView = viewCheck.value;
    }
    let validatedDefaultSort = null;
    if (data && data.defaultSort !== undefined) {
        const sortCheck = validateBoardDefaultInput_(data.defaultSort, ALLOWED_DEFAULT_SORTS, "정렬");
        if (!sortCheck.ok) {
            return JSONResponse_({ success: false, code: sortCheck.code, message: sortCheck.message });
        }
        validatedDefaultSort = sortCheck.value;
    }
    let validatedCardComments = null;
    if (data && data.cardComments !== undefined) {
        const ccCheck = validateBoardDefaultInput_(data.cardComments, ALLOWED_DEFAULT_CARD_COMMENTS, "카드 댓글");
        if (!ccCheck.ok) {
            return JSONResponse_({ success: false, code: ccCheck.code, message: ccCheck.message });
        }
        validatedCardComments = ccCheck.value;
    }
    // [v1.16.0] 담벼락 배치: default는 빈 칸으로 저장(환경 설정 기본값 따르기).
    let validatedMasonryLayout = null;
    if (data && data.masonryLayout !== undefined) {
        const mlCheck = validateBoardDefaultInput_(data.masonryLayout, ALLOWED_BOARD_MASONRY_LAYOUTS, "담벼락 배치");
        if (!mlCheck.ok) {
            return JSONResponse_({ success: false, code: mlCheck.code, message: mlCheck.message });
        }
        validatedMasonryLayout = mlCheck.value === "default" ? "" : mlCheck.value;
    }
    const wantsViewColumns = validatedDefaultView !== null || validatedDefaultSort !== null || validatedCardComments !== null || validatedMasonryLayout !== null;

    let finalPolicy = null;
    let finalTheme = "clean";
    let finalDefaultView = "kanban";
    let finalDefaultSort = "asc";
    let finalCardComments = "show";
    let finalMasonryLayout = "";
    let finalCover = null;
    let updatedRowObj = null;
    const lockRes = withScriptLock_(function () {
        const sheet = getSheet_("Boards");
        const rowIndex = findActiveRowIndex_(sheet, "Board_ID", boardId);
        if (rowIndex === -1) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }

        const policyColumns = BOARD_POLICY_COLUMNS.concat(BOARD_THEME_COLUMNS).concat(BOARD_COVER_COLUMNS).concat(BOARD_JOIN_COLUMNS);
        // 처음 보기 칸은 그 값을 저장할 때만 만든다(다른 정책만 바꿀 때는 기존 사본 시트 모양을 그대로 둔다).
        const headers = ensureColumns_(sheet, wantsViewColumns ? policyColumns.concat(BOARD_VIEW_COLUMNS) : policyColumns);
        const beforeVals = sheet.getRange(rowIndex, 1, 1, headers.length).getValues()[0];
        const beforeObj = {};
        for (let c = 0; c < headers.length; c++) beforeObj[headers[c]] = beforeVals[c];

        let validatedCover = null;
        if (data && data.cover !== undefined) {
            const coverCheck = validateBoardCoverInput_(boardId, data.cover, beforeObj);
            if (!coverCheck.ok) {
                return JSONResponse_({ success: false, code: coverCheck.code, message: coverCheck.message });
            }
            validatedCover = coverCheck;
        }

        const setBoolCol = function (colName, flag) {
            const idx = headers.indexOf(colName);
            if (idx !== -1) {
                sheet.getRange(rowIndex, idx + 1).setValue(flag ? "TRUE" : "FALSE");
            }
        };

        const enableJoin = data.requireJoinKey === true;
        const disableJoin = data.requireJoinKey === false;
        const reqIdx = headers.indexOf("Join_Key_Required");
        const keyIdx = headers.indexOf("Join_Key");
        const prevReqVal = reqIdx !== -1 ? beforeObj.Join_Key_Required : "";
        const prevKeyVal = keyIdx !== -1 ? beforeObj.Join_Key : "";
        let generatedJoinKey = "";

        const restorePreviousPolicy = function (restoreJoinKeyToo) {
            let restoreOk = true;
            const restoreCol = function (colName, val) {
                const idx = headers.indexOf(colName);
                if (idx !== -1) sheet.getRange(rowIndex, idx + 1).setValue(val !== undefined ? val : "");
            };
            try {
                if (reqIdx !== -1) sheet.getRange(rowIndex, reqIdx + 1).setValue(prevReqVal !== undefined ? prevReqVal : "");
                if (restoreJoinKeyToo && keyIdx !== -1) sheet.getRange(rowIndex, keyIdx + 1).setValue(prevKeyVal !== undefined ? prevKeyVal : "");
                if (data.isFrozen !== undefined) restoreCol("Is_Frozen", beforeObj.Is_Frozen);
                if (data.allowComments !== undefined) restoreCol("Allow_Comments", beforeObj.Allow_Comments);
                if (data.allowReactions !== undefined) restoreCol("Allow_Reactions", beforeObj.Allow_Reactions);
                if (data.requireApproval !== undefined) restoreCol("Require_Approval", beforeObj.Require_Approval);
                if (validatedTheme !== null) restoreCol("Board_Theme", beforeObj.Board_Theme);
                if (validatedCover !== null) restoreCol("Board_Cover", beforeObj.Board_Cover);
                if (validatedDefaultView !== null) restoreCol("Default_View", beforeObj.Default_View);
                if (validatedDefaultSort !== null) restoreCol("Default_Sort", beforeObj.Default_Sort);
                if (validatedCardComments !== null) restoreCol("Default_Card_Comments", beforeObj.Default_Card_Comments);
                if (validatedMasonryLayout !== null) restoreCol("Masonry_Layout", beforeObj.Masonry_Layout);
                SpreadsheetApp.flush();
            } catch (restoreErr) {
                restoreOk = false;
                console.error("참여 링크 정책 복원 실패: ", restoreErr);
            }
            return restoreOk;
        };

        // 1단계: 참여 링크를 켜는 요청이면 열쇠 준비·저장·세대 갱신을 먼저 끝낸다(실패 시 다른 정책 필드도 쓰지 않음).
        if (enableJoin) {
            const existingJoinKey = normalizeSheetText_(beforeObj.Join_Key);
            if (!isValidJoinKey_(existingJoinKey) && keyIdx !== -1) {
                let keyCellWritten = false;
                try {
                    generatedJoinKey = generateJoinKey_();
                    sheet.getRange(rowIndex, keyIdx + 1).setValue("'" + generatedJoinKey);
                    keyCellWritten = true;
                    SpreadsheetApp.flush();
                    syncSecretGenerationNoLock_("JOIN_" + boardId, generatedJoinKey);
                } catch (keyErr) {
                    const restoreOk = keyCellWritten ? restorePreviousPolicy(true) : true;
                    return JSONResponse_({
                        success: false,
                        restoreOk: restoreOk,
                        message: restoreOk
                            ? "참여 열쇠를 만들지 못해 아무 설정도 바꾸지 않았습니다."
                            : "참여 열쇠 저장과 복원에 실패했습니다. 시트를 확인해 주세요."
                    });
                }
            }
        }

        // 2단계: 다른 정책 필드 저장 -> 3단계: 마지막에 참여 링크 스위치 켜기
        try {
            if (data.isFrozen !== undefined) setBoolCol("Is_Frozen", Boolean(data.isFrozen));
            if (data.allowComments !== undefined) setBoolCol("Allow_Comments", Boolean(data.allowComments));
            if (data.allowReactions !== undefined) setBoolCol("Allow_Reactions", Boolean(data.allowReactions));
            if (data.requireApproval !== undefined) setBoolCol("Require_Approval", Boolean(data.requireApproval));
            if (validatedTheme !== null) {
                const themeIdx = headers.indexOf("Board_Theme");
                if (themeIdx !== -1) {
                    sheet.getRange(rowIndex, themeIdx + 1).setValue(validatedTheme);
                }
            }
            if (validatedCover !== null) {
                const coverIdx = headers.indexOf("Board_Cover");
                if (coverIdx !== -1) {
                    sheet.getRange(rowIndex, coverIdx + 1).setValue(validatedCover.sheetValue);
                }
            }
            if (validatedDefaultView !== null) {
                const viewIdx = headers.indexOf("Default_View");
                if (viewIdx !== -1) sheet.getRange(rowIndex, viewIdx + 1).setValue(validatedDefaultView);
            }
            if (validatedDefaultSort !== null) {
                const sortIdx = headers.indexOf("Default_Sort");
                if (sortIdx !== -1) sheet.getRange(rowIndex, sortIdx + 1).setValue(validatedDefaultSort);
            }
            if (validatedCardComments !== null) {
                const ccIdx = headers.indexOf("Default_Card_Comments");
                if (ccIdx !== -1) sheet.getRange(rowIndex, ccIdx + 1).setValue(validatedCardComments);
            }
            if (validatedMasonryLayout !== null) {
                const mlIdx = headers.indexOf("Masonry_Layout");
                if (mlIdx !== -1) sheet.getRange(rowIndex, mlIdx + 1).setValue(validatedMasonryLayout);
            }
            if (enableJoin && reqIdx !== -1) {
                sheet.getRange(rowIndex, reqIdx + 1).setValue("TRUE");
            } else if (disableJoin) {
                setBoolCol("Join_Key_Required", false);
            }
            SpreadsheetApp.flush();
        } catch (saveErr) {
            const restoreOk = restorePreviousPolicy(Boolean(generatedJoinKey));
            return JSONResponse_({
                success: false,
                restoreOk: restoreOk,
                message: restoreOk
                    ? "정책을 저장하지 못해 이전 상태로 되돌렸습니다."
                    : "정책 저장과 이전 상태 복원에 실패했습니다. 시트를 확인해 주세요."
            });
        }

        const rowVals = sheet.getRange(rowIndex, 1, 1, headers.length).getValues()[0];
        const rowObj = {};
        for (let c = 0; c < headers.length; c++) rowObj[headers[c]] = rowVals[c];
        finalPolicy = extractBoardPolicy_(rowObj);
        finalTheme = normalizeBoardTheme_(rowObj.Board_Theme);
        finalDefaultView = normalizeBoardDefaultView_(rowObj.Default_View);
        finalDefaultSort = normalizeBoardDefaultSort_(rowObj.Default_Sort);
        finalCardComments = normalizeBoardDefaultCardComments_(rowObj.Default_Card_Comments);
        finalMasonryLayout = normalizeBoardMasonryLayout_(rowObj.Masonry_Layout);
        updatedRowObj = rowObj;
        runBestEffortCacheSteps_("updateBoardPolicy 커밋 후 캐시·버전 무효화", [
            function () { invalidateBoardsMetaCache_(); },
            function () { clearCache_({ skipFlush: true }); },
            function () { bumpLobbyVersion_(); },
            function () { bumpBoardVersion_(boardId); }
        ]);
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    if (updatedRowObj) {
        // 저장은 이미 끝났으므로 다시 세기가 실패해도 성공 응답을 유지한다(대표 이미지는 글 수 없이 계산).
        let freshCounts = {};
        try { freshCounts = readLobbyBoardCounts_() || {}; } catch (e) { console.warn("updateBoardPolicy 로비 집계 실패: " + e); }
        finalCover = resolveBoardCoverForLobby_(updatedRowObj, freshCounts[boardId]);
    }

    return JSONResponse_({
        success: true,
        policy: finalPolicy,
        theme: finalTheme,
        defaultView: finalDefaultView,
        defaultSort: finalDefaultSort,
        cardComments: finalCardComments,
        masonryLayout: finalMasonryLayout,
        coverSetting: finalCover ? finalCover.setting : "auto",
        coverSource: finalCover ? finalCover.source : "auto",
        coverFileId: finalCover ? finalCover.fileId : null,
        coverThumbUrl: finalCover ? finalCover.thumbUrl : null,
        autoCoverFileId: finalCover ? finalCover.autoFileId : null,
        autoCoverThumbUrl: (finalCover && finalCover.autoFileId) ? buildDriveCoverThumbUrl_(finalCover.autoFileId, 640) : null
    });
}

/**
 * [2026-11-29] D-B9 프로젝트 대표 이미지 후보 사진 목록 조회 (교사 전용, 최근 30개 이하).
 */
function handleListBoardCoverPhotos_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const boardId = String((data && data.boardId) || "").trim();
    const boardMeta = boardId ? findBoardMeta_(boardId) : null;
    if (!boardMeta) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }

    const photos = listEligibleBoardCoverPhotos_(boardId).slice(0, BOARD_COVER_PHOTOS_MAX);
    return JSONResponse_({
        success: true,
        photos: photos
    });
}

/**
 * [2026-11-29] D-B9 프로젝트 대표 이미지 직접 업로드 (교사 전용, 이미지 MIME jpg/png/webp/gif 한정).
 * 기존 업로드 검증(validateUploadFile_) 및 프로젝트 폴더 업로드(uploadFileToDrive_)를 재사용한다.
 */
function handleUploadBoardCover_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const boardId = String((data && data.boardId) || "").trim();
    const boardMeta = boardId ? findBoardMeta_(boardId) : null;
    if (!boardMeta) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }

    const validatedFile = validateUploadFile_(data.fileData, data.fileName, data.fileMimeType);
    if (!validatedFile.ok) {
        return JSONResponse_(validatedFile.error);
    }
    if (!isCoverImageMime_(validatedFile.mime)) {
        return JSONResponse_({
            success: false,
            code: "INVALID_FILE",
            message: "대표 이미지는 JPG, PNG, WebP, GIF 형식만 올릴 수 있습니다."
        });
    }

    const boardName = normalizeSheetText_(boardMeta.Board_Name) || "미분류_프로젝트";
    let uploaded;
    try {
        uploaded = uploadFileToDrive_(
            data.fileData,
            data.fileName,
            validatedFile.mime,
            boardName,
            "cover",
            validatedFile
        );
    } catch (err) {
        return JSONResponse_({
            success: false,
            code: "UPLOAD_FAILED",
            message: "대표 이미지를 올리지 못했습니다: " + (err && err.message ? err.message : String(err))
        });
    }

    let finalCover = null;
    const lockRes = withScriptLock_(function () {
        const sheet = getSheet_("Boards");
        const rowIndex = findActiveRowIndex_(sheet, "Board_ID", boardId);
        if (rowIndex === -1) {
            try { DriveApp.getFileById(uploaded.fileId).setTrashed(true); } catch (e) {}
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }

        const headers = ensureColumns_(sheet, BOARD_THEME_COLUMNS.concat(BOARD_COVER_COLUMNS));
        const coverColIdx = headers.indexOf("Board_Cover");
        const uploadsColIdx = headers.indexOf("Board_Cover_File_IDs");
        const existingUploads = uploadsColIdx !== -1 ? sheet.getRange(rowIndex, uploadsColIdx + 1).getValue() : "";
        const nextUploads = appendCoverUploadId_(existingUploads, uploaded.fileId);

        if (coverColIdx !== -1) {
            sheet.getRange(rowIndex, coverColIdx + 1).setValue(uploaded.fileId);
        }
        if (uploadsColIdx !== -1) {
            sheet.getRange(rowIndex, uploadsColIdx + 1).setValue(nextUploads);
        }
        SpreadsheetApp.flush();

        const rowVals = sheet.getRange(rowIndex, 1, 1, headers.length).getValues()[0];
        const rowObj = {};
        for (let c = 0; c < headers.length; c++) rowObj[headers[c]] = rowVals[c];
        invalidateBoardsMetaCache_();
        clearCache_();
        bumpLobbyVersion_();
        bumpBoardVersion_(boardId);
        const freshCounts = readLobbyBoardCounts_();
        finalCover = resolveBoardCoverForLobby_(rowObj, freshCounts[boardId]);
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    return JSONResponse_({
        success: true,
        boardId: boardId,
        fileId: uploaded.fileId,
        coverSetting: finalCover ? finalCover.setting : uploaded.fileId,
        coverSource: "upload",
        coverFileId: uploaded.fileId,
        coverThumbUrl: buildDriveCoverThumbUrl_(uploaded.fileId, 640),
        autoCoverFileId: finalCover ? finalCover.autoFileId : null,
        autoCoverThumbUrl: (finalCover && finalCover.autoFileId) ? buildDriveCoverThumbUrl_(finalCover.autoFileId, 640) : null
    });
}

/**
 * [2026-11-27] M4 좋아요(하트) 토글 (toggleReaction).
 * 1인 1하트. 잠금 안에서 (Post_ID, User_ID) 중복 없이 추가/제거한다.
 */
function handleToggleReaction_(data) {
    const writeAuth = resolveWriteSession_(data && data.session);
    if (!writeAuth.ok) {
        return JSONResponse_(writeAuth.error);
    }

    const targetPostId = String((data && data.postId) || "").trim();
    perfLap_("auth");
    const postMeta = findActivePostMetaById_(targetPostId, requestBoardId_(data));
    perfLap_("postFind");
    if (!postMeta) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
    }
    const targetBoardId = postMeta.Board_ID;
    const accessCheck = checkBoardAccessForWrite_(writeAuth, targetBoardId);
    if (!accessCheck.ok) {
        return JSONResponse_(accessCheck.error);
    }
    const visCheck = checkPostVisibilityForViewer_(postMeta, writeAuth);
    if (!visCheck.ok) {
        return JSONResponse_(visCheck.error);
    }
    const reqBoardId = String((data && data.boardId) || "").trim();
    if (reqBoardId && reqBoardId !== targetBoardId) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "요청한 프로젝트와 게시글의 프로젝트가 일치하지 않습니다." });
    }

    // [v1.10.1] 좋아요는 스크립트 잠금을 쓰지 않는다. 지우지 않고 '켬/끔' 기록을 덧붙이기만 하고(appendRow는 동시에 써도 섞이지 않음),
    // 읽을 때 학생·글마다 마지막 기록만 본다(effectiveReactionRows_). 정책은 잠금 대신 Boards 행을 새로 읽어 확인한다.
    const liveBoardEntry = findActiveRowObject_(getSheet_("Boards"), "Board_ID", targetBoardId);
    if (!liveBoardEntry) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }
    const policyCheck = checkWritePolicy_(writeAuth.session, targetBoardId, "react", liveBoardEntry.obj, { insideLock: true });
    if (!policyCheck.ok) {
        return JSONResponse_(policyCheck.error);
    }

    if (!writeAuth.isAdmin && visCheck.isPending) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "승인 대기 중인 글은 공개된 후 좋아요를 누를 수 있습니다." });
    }

    const actorId = resolveAuthorFromSession_(writeAuth).authorId;
    if (!actorId) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "사용자 세션을 확인할 수 없습니다." });
    }

    perfLap_("boardCheck");
    const after = appendReactionAndCount_(targetBoardId, targetPostId, actorId, data && data.liked);
    return JSONResponse_({ success: true, liked: after.liked, likeCount: after.likeCount });
}

/**
 * [v1.10.1] 좋아요 기록 한 줄을 잠금 없이 덧붙이고 그 대상(글 또는 댓글)의 상태를 돌려준다.
 * [v1.11.0] 댓글 하트도 같이 쓴다. 대상 ID는 Post_ID 칸에 넣는다(댓글 ID는 c_로 시작해 글 ID와 겹치지 않음).
 * 새 앱은 원하는 상태(liked: true/false)를 보낸다. 같은 요청이 두 번 와도 결과가 같다. 값이 없으면 지금 상태를 뒤집는다.
 */
function appendReactionAndCount_(boardId, targetId, actorId, likedInput) {
    const rSheet = reactionsSheetForWrite_(boardId);
    perfLap_("reactionSheet");
    let wantLiked;
    if (typeof likedInput === "boolean") {
        wantLiked = likedInput;
    } else {
        const before = readReactionStateForPost_(rSheet, targetId, actorId);
        wantLiked = !before.liked;
    }

    const rHeaders = readReactionHeaders_(rSheet);
    perfLap_("reactionHeaders");
    const rowDataObj = {
        "Reaction_ID": "react_" + Utilities.getUuid(),
        "Board_ID": boardId,
        "Post_ID": targetId,
        "User_ID": actorId,
        "Type": wantLiked ? REACTION_ON_TYPE : REACTION_OFF_TYPE,
        "Created_At": new Date().toISOString()
    };
    const rowValues = rHeaders.map(function (h) { return rowDataObj[h] !== undefined ? rowDataObj[h] : ""; });
    appendReactionRow_(rSheet, rowValues);
    perfLap_("reactionAppend");

    // 덧붙인 뒤에 다시 읽어 개수를 센다(그 사이 다른 학생의 기록도 반영). 캐시 세대는 덧붙인 뒤에 바꾸므로
    // 그 전에 시트를 읽던 getBoardData는 세대가 달라져 옛 내용을 캐시에 넣지 않는다.
    let after = readReactionStateForPost_(rSheet, targetId, actorId);
    perfLap_("reactionRead");
    // [v1.17.0] 잠금 없이 여럿이 한꺼번에 끝에 붙이면 드물게 한 줄이 사라졌다(30명 시험에서 1~3개, 잠금을 나누기 전에도 있었음).
    // 다시 읽었을 때 내 기록이 바라던 상태가 아니면 같은 줄을 다시 붙인다(새 기록 ID, 최대 2번).
    for (let retry = 0; retry < REACTION_APPEND_VERIFY_RETRIES && after.liked !== wantLiked; retry++) {
        Utilities.sleep(150 + Math.floor(Math.random() * 350));
        rowDataObj["Reaction_ID"] = "react_" + Utilities.getUuid();
        rowDataObj["Created_At"] = new Date().toISOString();
        appendReactionRow_(rSheet, rHeaders.map(function (h) { return rowDataObj[h] !== undefined ? rowDataObj[h] : ""; }));
        after = readReactionStateForPost_(rSheet, targetId, actorId);
        perfLap_("reactionRetry");
    }
    try {
        invalidateContentWriteCaches_(boardId);
    } catch (err) {
        console.error("좋아요 캐시 무효화 실패 (응답 성공 유지): ", err);
    }
    perfNote_("reactionStale", after.staleRows);
    if (after.staleRows >= REACTION_COMPACT_THRESHOLD) {
        try {
            const compacted = compactReactionsIfIdle_();
            if (compacted && !compacted.skipped) perfNote_("reactionCompacted", compacted.deleted);
        } catch (err) { console.error("좋아요 기록 정리 실패: ", err); }
    }
    return after;
}

/**
 * [v1.11.0] 댓글 하트(toggleCommentReaction). 글 좋아요와 같은 규칙: 1인 1하트, 누른 사람은 보이지 않음,
 * 프로젝트의 '좋아요 허용'·마감·권한을 따르고, 승인 대기 글의 댓글에는 누를 수 없다.
 */
function handleToggleCommentReaction_(data) {
    const writeAuth = resolveWriteSession_(data && data.session);
    if (!writeAuth.ok) {
        return JSONResponse_(writeAuth.error);
    }
    const targetCommentId = String((data && data.commentId) || "").trim();
    const commentMeta = findActiveCommentMetaById_(targetCommentId, requestBoardId_(data));
    if (!commentMeta || !commentMeta.postMeta) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "댓글을 찾을 수 없습니다." });
    }
    const targetBoardId = commentMeta.Board_ID;
    const accessCheck = checkBoardAccessForWrite_(writeAuth, targetBoardId);
    if (!accessCheck.ok) {
        return JSONResponse_(accessCheck.error);
    }
    const visCheck = checkPostVisibilityForViewer_(commentMeta.postMeta, writeAuth);
    if (!visCheck.ok) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "댓글을 찾을 수 없습니다." });
    }
    const reqBoardId = String((data && data.boardId) || "").trim();
    if (reqBoardId && reqBoardId !== targetBoardId) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "요청한 프로젝트와 댓글의 프로젝트가 일치하지 않습니다." });
    }
    const liveBoardEntry = findActiveRowObject_(getSheet_("Boards"), "Board_ID", targetBoardId);
    if (!liveBoardEntry) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }
    const policyCheck = checkWritePolicy_(writeAuth.session, targetBoardId, "react", liveBoardEntry.obj, { insideLock: true });
    if (!policyCheck.ok) {
        return JSONResponse_(policyCheck.error);
    }
    if (!writeAuth.isAdmin && visCheck.isPending) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "승인 대기 중인 글의 댓글에는 하트를 누를 수 없습니다." });
    }
    const actorId = resolveAuthorFromSession_(writeAuth).authorId;
    if (!actorId) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "사용자 세션을 확인할 수 없습니다." });
    }
    const after = appendReactionAndCount_(targetBoardId, targetCommentId, actorId, data && data.liked);
    return JSONResponse_({ success: true, liked: after.liked, likeCount: after.likeCount });
}

const REACTION_ON_TYPE = "heart";
const REACTION_OFF_TYPE = "heart_off";
const REACTION_COMPACT_THRESHOLD = 300;
const REACTION_APPEND_VERIFY_RETRIES = 2;

/**
 * [v1.18.0] 하트 기록 한 줄 붙이기. 잠금 없이 여럿이 동시에 붙이므로 시트의 appendRow 대신 Sheets API의 '줄 끼워 넣기'(INSERT_ROWS)를 쓴다.
 * appendRow는 '마지막 줄 다음'을 각자 정해 쓰다 보니, 같은 순간 둘이 같은 줄에 써서 하나가 덮이는 일이 있었다
 * (30명 시험 하트 90개 중 1개, 다시 확인을 통과한 뒤에 덮이면 알아챌 수 없음). 끼워 넣기는 요청마다 새 줄을 만들어 덮이지 않는다.
 * API를 못 쓰는 사본이거나 실패하면 원래 방식으로 쓴다(하트는 같은 기록이 두 번 붙어도 결과가 같다).
 */
function appendReactionRow_(rSheet, rowValues) {
    if (sheetsApiAvailable_()) {
        try {
            const ssId = getSpreadsheet_().getId();
            const lastRow = rSheet.getLastRow();
            perfLap_("reactionLastRow");
            if (sheetsApiAppendRow_(ssId, rSheet.getName(), rowValues, lastRow)) {
                perfNote_("reactionApi", 1);
                return;
            }
        } catch (err) {
            console.error("하트 기록 API 붙이기 실패(원래 방식으로): ", err);
        }
    }
    rSheet.appendRow(rowValues);
    SpreadsheetApp.flush();
}

function readReactionHeaders_(rSheet) {
    const lastCol = rSheet.getLastColumn();
    const hdr = lastCol > 0 ? rSheet.getRange(1, 1, 1, lastCol).getValues()[0] : [];
    return hdr.length ? hdr : REACTIONS_HEADERS.slice();
}

/**
 * [v1.10.1] 좋아요 기록(행 순서대로)을 학생·글마다 마지막 기록 하나로 줄이고, 그 마지막이 '켬'인 것만 돌려준다.
 * Type이 heart_off이면 끔, 그 밖(heart, 옛 행)은 켬.
 */
function effectiveReactionRows_(rows) {
    const list = Array.isArray(rows) ? rows : [];
    const last = {};
    const order = [];
    for (let i = 0; i < list.length; i++) {
        const r = list[i];
        const pid = String((r && r.Post_ID) || "").trim();
        const uid = normalizeAuthorIdForCompare_(r && r.User_ID);
        if (!pid || !uid) continue;
        const key = pid + "|" + uid;
        if (!(key in last)) order.push(key);
        last[key] = r;
    }
    const out = [];
    for (let i = 0; i < order.length; i++) {
        const r = last[order[i]];
        if (String(r.Type || "").trim() !== REACTION_OFF_TYPE) out.push(r);
    }
    return out;
}

/**
 * 한 글의 좋아요 상태: 이 학생이 눌렀는지, 전체 개수, 정리할 만한 지난 기록 수(시트 전체 기준).
 */
function readReactionStateForPost_(rSheet, postId, actorId) {
    const values = rSheet.getDataRange().getValues();
    const headers = values[0] || REACTIONS_HEADERS;
    const postIdx = headers.indexOf("Post_ID");
    const userIdx = headers.indexOf("User_ID");
    const typeIdx = headers.indexOf("Type");
    const target = String(postId || "").trim();
    const lastType = {};
    const targetUsers = {};
    let total = 0;
    for (let i = 1; i < values.length; i++) {
        const uid = normalizeAuthorIdForCompare_(values[i][userIdx]);
        const pid = String(values[i][postIdx]).trim();
        if (!uid || !pid) continue;
        total++;
        const key = pid + "|" + uid;
        lastType[key] = typeIdx === -1 ? REACTION_ON_TYPE : String(values[i][typeIdx]).trim();
        if (pid === target) targetUsers[uid] = key;
    }
    let liveOn = 0;
    Object.keys(lastType).forEach(function (key) {
        if (lastType[key] !== REACTION_OFF_TYPE) liveOn++;
    });
    let likeCount = 0;
    let liked = false;
    Object.keys(targetUsers).forEach(function (uid) {
        if (lastType[targetUsers[uid]] === REACTION_OFF_TYPE) return;
        likeCount++;
        if (uid === actorId) liked = true;
    });
    return { liked: liked, likeCount: likeCount, staleRows: total - liveOn };
}

/**
 * [v1.10.1] 지난 좋아요 기록 정리: 학생·글마다 마지막 '켬' 한 줄만 남기고 지운다.
 * 잠금을 기다리지 않는다(다른 쓰기가 줄 서 있으면 다음 기회로). 덧붙이기는 잠금 없이 끝에 붙으므로
 * 읽은 범위 안의 행 번호는 바뀌지 않는다(행 지우기는 모두 잠금 안에서 한다).
 */
function compactReactionsIfIdle_() {
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(0)) return { skipped: true, deleted: 0 };
    try {
        // [v1.20.0] 여러 프로젝트에 걸친 정리. 탭을 나누면 프로젝트 탭마다 돈다.
        const rSheet = contentSheet_("Reactions", CONTENT_ALL_BOARDS_);
        if (!rSheet || rSheet.getLastRow() <= 2) return { skipped: false, deleted: 0 };
        const values = rSheet.getDataRange().getValues();
        const headers = values[0] || [];
        const postIdx = headers.indexOf("Post_ID");
        const userIdx = headers.indexOf("User_ID");
        const typeIdx = headers.indexOf("Type");
        if (postIdx === -1 || userIdx === -1) return { skipped: false, deleted: 0 };
        const lastRowByKey = {};
        const keyOfRow = {};
        for (let i = 1; i < values.length; i++) {
            const uid = normalizeAuthorIdForCompare_(values[i][userIdx]);
            const pid = String(values[i][postIdx]).trim();
            if (!uid || !pid) continue;
            const key = pid + "|" + uid;
            lastRowByKey[key] = i;
            keyOfRow[i] = key;
        }
        const toDelete = [];
        Object.keys(keyOfRow).forEach(function (k) {
            const i = Number(k);
            const isLast = lastRowByKey[keyOfRow[i]] === i;
            const type = typeIdx === -1 ? REACTION_ON_TYPE : String(values[i][typeIdx]).trim();
            if (!isLast || type === REACTION_OFF_TYPE) toDelete.push(i + 1);
        });
        deleteRowsInBulk_(rSheet, toDelete);
        if (toDelete.length) SpreadsheetApp.flush();
        return { skipped: false, deleted: toDelete.length };
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }
}

/**
 * [2026-11-27] M4 글 고정/해제 (관리자 전용, pinPost).
 */
function handlePinPost_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const targetPostId = String((data && data.postId) || "").trim();
    const pinned = Boolean(data && data.pinned);
    let targetBoardId = "";
    let pinnedAtVal = "";

    const lockRes = withScriptLock_(function () {
        const postMeta = findActivePostMetaById_(targetPostId, requestBoardId_(data));
        if (!postMeta) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
        }
        if (findActiveRowIndex_(getSheet_("Boards"), "Board_ID", postMeta.Board_ID) === -1) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }
        targetBoardId = postMeta.Board_ID;

        const sheet = contentSheet_("Posts", targetBoardId);
        const headers = ensureColumns_(sheet, POST_M4_COLUMNS);
        const pinIdx = headers.indexOf("Is_Pinned");
        const pinAtIdx = headers.indexOf("Pinned_At");
        pinnedAtVal = pinned ? new Date().toISOString() : "";
        if (pinIdx !== -1) sheet.getRange(postMeta.rowIndex, pinIdx + 1).setValue(pinned ? "TRUE" : "FALSE");
        if (pinAtIdx !== -1) sheet.getRange(postMeta.rowIndex, pinAtIdx + 1).setValue(pinned ? ("'" + pinnedAtVal) : "");
        SpreadsheetApp.flush();
        clearCache_({ skipFlush: true, boardId: targetBoardId });
        bumpBoardVersion_(targetBoardId);
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    return JSONResponse_({ success: true, isPinned: pinned, pinnedAt: pinnedAtVal });
}

/**
 * [2026-11-27] M4 카드 색 변경 (setPostColor).
 * 작성자 본인 또는 관리자, 쓰기 정책 적용. 허용 8색 외 INVALID_INPUT.
 */
function handleSetPostColor_(data) {
    const writeAuth = resolveWriteSession_(data && data.session);
    if (!writeAuth.ok) {
        return JSONResponse_(writeAuth.error);
    }

    const targetPostId = String((data && data.postId) || "").trim();
    const postMeta = findActivePostMetaById_(targetPostId, requestBoardId_(data));
    if (!postMeta) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
    }
    const targetBoardId = postMeta.Board_ID;
    const accessCheck = checkBoardAccessForWrite_(writeAuth, targetBoardId);
    if (!accessCheck.ok) {
        return JSONResponse_(accessCheck.error);
    }
    const visCheck = checkPostVisibilityForViewer_(postMeta, writeAuth);
    if (!visCheck.ok) {
        return JSONResponse_(visCheck.error);
    }
    const reqBoardId = String((data && data.boardId) || "").trim();
    if (reqBoardId && reqBoardId !== targetBoardId) {
        return JSONResponse_({ success: false, code: "FORBIDDEN", message: "요청한 프로젝트와 게시글의 프로젝트가 일치하지 않습니다." });
    }

    const policyCheck = checkWritePolicy_(writeAuth.session, targetBoardId, "setPostColor", accessCheck.board);
    if (!policyCheck.ok) {
        return JSONResponse_(policyCheck.error);
    }

    const rawColor = (data && data.color !== undefined && data.color !== null)
        ? String(data.color).trim().toLowerCase()
        : null;
    if (rawColor === null || !Object.prototype.hasOwnProperty.call(ALLOWED_CARD_COLORS, rawColor)) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "허용되지 않는 카드 색상입니다." });
    }

    const lockRes = withScriptLock_(function () {
        const sheet = contentSheet_("Posts", targetBoardId);
        const latestPostMeta = findActivePostMetaById_(targetPostId, requestBoardId_(data));
        if (!latestPostMeta || latestPostMeta.Board_ID !== targetBoardId) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
        }
        const latestVis = checkPostVisibilityForViewer_(latestPostMeta, writeAuth);
        if (!latestVis.ok) {
            return JSONResponse_(latestVis.error);
        }
        const latestBoardEntry = findActiveRowObject_(getSheet_("Boards"), "Board_ID", targetBoardId);
        if (!latestBoardEntry) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }
        const latestBoardMeta = latestBoardEntry.obj;
        const latestPolicy = checkWritePolicy_(writeAuth.session, targetBoardId, "setPostColor", latestBoardMeta, { insideLock: true });
        if (!latestPolicy.ok) {
            return JSONResponse_(latestPolicy.error);
        }
        const rowIndex = latestPostMeta.rowIndex;
        if (!verifyOwnership_(sheet, "Post_ID", targetPostId, writeAuth.session)) {
            return JSONResponse_({ success: false, code: "FORBIDDEN", message: "이 게시글의 색상을 변경할 권한이 없습니다." });
        }
        const headers = ensureColumns_(sheet, POST_M4_COLUMNS);
        const colorIdx = headers.indexOf("Card_Color");
        if (colorIdx !== -1) {
            sheet.getRange(rowIndex, colorIdx + 1).setValue(rawColor !== "" ? ("'" + rawColor) : "");
        }
        SpreadsheetApp.flush();
        // [오류 방지] 캐시 세대·보드 버전은 잠금 안에서 바꾼다. 잠금을 푼 뒤 바꾸면 그 사이 다른 요청이 옛 캐시를 다시 채울 수 있다.
        invalidateContentWriteCaches_(targetBoardId);
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    return JSONResponse_({ success: true, cardColor: rawColor });
}

/**
 * [v1.13.0] 고른 글 여러 개를 한 번에 처리 (관리자 전용, bulkPostAction).
 * op: approve(승인) | pin(고정) | unpin(고정 해제) | move(주제 옮기기, newTopic) | trash(휴지통).
 * 한 번의 잠금 안에서 시트를 한 번 읽고, 캐시·버전 무효화도 한 번만 한다.
 * 글마다 결과를 돌려준다: 이 프로젝트의 활성 글이 아니면 NOT_FOUND, 승인 대기가 아닌 글 승인은 바뀐 것 없이 성공.
 * 휴지통은 글마다 Delete_Op_ID를 따로 줘서 휴지통에서 하나씩 되살릴 수 있다(단건 삭제와 같음).
 */
/* 휴지통 일괄 복구(TRASH_RESTORE_BATCH_MAX)와 같은 50개: 잠금 시간을 짧게 두고, 지운 것을 한 번에 되살릴 수 있게. */
const BULK_POST_ACTION_MAX = 50;
const BULK_POST_ACTION_OPS_ = ["approve", "pin", "unpin", "move", "trash"];

function handleBulkPostAction_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }
    const boardId = String((data && data.boardId) || "").trim();
    const op = String((data && data.op) || "").trim().toLowerCase();
    if (!boardId || BULK_POST_ACTION_OPS_.indexOf(op) === -1) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "처리할 일을 알 수 없습니다." });
    }
    const rawIds = data && Array.isArray(data.postIds) ? data.postIds : null;
    const postIds = [];
    const seenIds = {};
    if (rawIds) {
        for (let i = 0; i < rawIds.length; i++) {
            if (typeof rawIds[i] !== "string" && typeof rawIds[i] !== "number") continue;
            const id = String(rawIds[i]).trim();
            if (!id || seenIds[id]) continue;
            seenIds[id] = true;
            postIds.push(id);
        }
    }
    if (postIds.length === 0) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "글을 하나 이상 골라 주세요." });
    }
    if (postIds.length > BULK_POST_ACTION_MAX) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "한 번에 " + BULK_POST_ACTION_MAX + "개까지 처리할 수 있어요." });
    }
    const newTopic = op === "move" ? normalizeSheetText_(data && data.newTopic) : "";

    const results = [];
    let changedCount = 0;
    let shareTargets = [];
    let shareActiveRefs = null;
    let firstOpId = "";
    let renumbered = false;
    const lockRes = withScriptAndCommentLock_(function () {
        if (findActiveRowIndex_(getSheet_("Boards"), "Board_ID", boardId) === -1) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }
        const sheet = contentSheet_("Posts", boardId);
        if (op === "approve" || op === "pin" || op === "unpin") ensureColumns_(sheet, POST_M4_COLUMNS);
        const values = sheet.getDataRange().getValues();
        const headers = values[0] || [];
        const idIdx = headers.indexOf("Post_ID");
        const boardIdx = headers.indexOf("Board_ID");
        const statusIdx = headers.indexOf("Status");
        const topicIdx = headers.indexOf("Topic");
        const orderIdx = headers.indexOf("Sort_Order");
        const approvalIdx = headers.indexOf("Approval");
        const pinIdx = headers.indexOf("Is_Pinned");
        const pinAtIdx = headers.indexOf("Pinned_At");
        const fileIdx = headers.indexOf("File_ID");
        const tsIdx = headers.indexOf("Timestamp");
        if (idIdx === -1 || boardIdx === -1) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
        }
        if (op === "move") {
            if (topicIdx === -1 || orderIdx === -1) {
                return JSONResponse_({ success: false, message: "Sort_Order 컬럼이 없습니다. 페이지를 새로고침한 뒤 다시 시도해 주세요." });
            }
            if (!isAllowedTopicForBoard_(boardId, newTopic, values, true)) {
                return JSONResponse_({ success: false, code: "NOT_FOUND", message: "해당 프로젝트에 존재하지 않는 주제입니다." });
            }
        }

        // 이 프로젝트의 활성 글 행 찾기(한 번 훑기)
        const rowById = {};
        for (let i = 1; i < values.length; i++) {
            if (statusIdx !== -1 && isRowDeleted_(values[i][statusIdx])) continue;
            if (String(values[i][boardIdx]).trim() !== boardId) continue;
            const rid = String(values[i][idIdx]).trim();
            if (rid && seenIds[rid] && rowById[rid] === undefined) rowById[rid] = i + 1;
        }
        const targets = [];
        for (let k = 0; k < postIds.length; k++) {
            const id = postIds[k];
            if (rowById[id] === undefined) {
                results.push({ postId: id, success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
            } else {
                targets.push({ id: id, row: rowById[id] });
            }
        }
        if (targets.length === 0) return null;

        if (op === "approve") {
            for (let k = 0; k < targets.length; k++) {
                const row = values[targets[k].row - 1];
                const pending = approvalIdx !== -1 && normalizePostApproval_(row[approvalIdx]) === "Pending";
                if (pending) {
                    sheet.getRange(targets[k].row, approvalIdx + 1).setValue("Approved");
                    changedCount++;
                }
                results.push({ postId: targets[k].id, success: true, changed: pending, approval: "Approved" });
            }
        } else if (op === "pin" || op === "unpin") {
            const pinned = op === "pin";
            const pinnedAtVal = pinned ? new Date().toISOString() : "";
            for (let k = 0; k < targets.length; k++) {
                const row = values[targets[k].row - 1];
                const wasPinned = pinIdx !== -1 && String(row[pinIdx]).trim().toUpperCase() === "TRUE";
                if (wasPinned !== pinned) {
                    if (pinIdx !== -1 && pinAtIdx === pinIdx + 1) {
                        sheet.getRange(targets[k].row, pinIdx + 1, 1, 2).setValues([[pinned ? "TRUE" : "FALSE", pinned ? ("'" + pinnedAtVal) : ""]]);
                    } else {
                        if (pinIdx !== -1) sheet.getRange(targets[k].row, pinIdx + 1).setValue(pinned ? "TRUE" : "FALSE");
                        if (pinAtIdx !== -1) sheet.getRange(targets[k].row, pinAtIdx + 1).setValue(pinned ? ("'" + pinnedAtVal) : "");
                    }
                    changedCount++;
                }
                results.push({ postId: targets[k].id, success: true, changed: wasPinned !== pinned, isPinned: pinned, pinnedAt: wasPinned === pinned ? undefined : pinnedAtVal });
            }
        } else if (op === "move") {
            // 옮겨 갈 주제의 맨 뒤에 고른 순서대로 붙인다(단건 movePost에서 nextPostId 없이 옮길 때와 같은 자리).
            const STEP = 1000000;
            // 이미 그 주제에 있는 글은 옮기지 않으므로 자리 계산에 그대로 넣는다.
            const moving = {};
            for (let k = 0; k < targets.length; k++) {
                if (normalizeSheetText_(values[targets[k].row - 1][topicIdx]) !== newTopic) moving[targets[k].id] = true;
            }
            const siblings = [];
            let hasBlank = false;
            for (let i = 1; i < values.length; i++) {
                if (statusIdx !== -1 && isRowDeleted_(values[i][statusIdx])) continue;
                if (String(values[i][boardIdx]).trim() !== boardId) continue;
                const rid = String(values[i][idIdx]).trim();
                if (moving[rid]) continue;
                if (normalizeSheetText_(values[i][topicIdx]) !== newTopic) continue;
                const raw = values[i][orderIdx];
                const blank = raw === "" || raw === null || isNaN(Number(raw));
                if (blank) hasBlank = true;
                siblings.push({ row: i + 1, blank: blank, order: blank ? 0 : Number(raw), ts: tsIdx === -1 ? 0 : (new Date(values[i][tsIdx]).getTime() || 0) });
            }
            siblings.sort(function (a, b) {
                if (a.blank !== b.blank) return a.blank ? 1 : -1;
                if (a.order !== b.order) return a.order - b.order;
                return a.ts - b.ts;
            });
            if (hasBlank) {
                renumbered = true;
                for (let k = 0; k < siblings.length; k++) {
                    siblings[k].order = (k + 1) * STEP;
                    sheet.getRange(siblings[k].row, orderIdx + 1).setValue(siblings[k].order);
                }
            }
            let last = siblings.length > 0 ? siblings[siblings.length - 1].order : 0;
            for (let k = 0; k < targets.length; k++) {
                const row = values[targets[k].row - 1];
                const sameTopic = normalizeSheetText_(row[topicIdx]) === newTopic;
                if (sameTopic) {
                    results.push({ postId: targets[k].id, success: true, changed: false, topic: newTopic });
                    continue;
                }
                last = last + STEP;
                sheet.getRange(targets[k].row, topicIdx + 1).setValue(newTopic !== "" ? "'" + newTopic : "");
                sheet.getRange(targets[k].row, orderIdx + 1).setValue(last);
                changedCount++;
                results.push({ postId: targets[k].id, success: true, changed: true, topic: newTopic, sortOrder: last });
            }
        } else if (op === "trash") {
            const deletedAt = new Date().toISOString();
            const opIdByRow = {};
            const rootSet = {};
            const opIdByPost = {};
            const rows = [];
            const files = [];
            for (let k = 0; k < targets.length; k++) {
                const opId = "op_" + Utilities.getUuid();
                if (!firstOpId) firstOpId = opId;
                opIdByRow[targets[k].row] = opId;
                rootSet[targets[k].row] = true;
                opIdByPost[targets[k].id] = opId;
                rows.push(targets[k].row);
                if (fileIdx !== -1) files.push(normalizeSheetText_(values[targets[k].row - 1][fileIdx]));
            }
            markRowsSoftDeleted_(sheet, rows, { deletedAt: deletedAt, deletedBy: "teacher_admin", opId: firstOpId, opIdByRow: opIdByRow, rootRowSet: rootSet, values: values });
            const cSheet = contentSheet_("Comments", boardId);
            if (cSheet && cSheet.getLastRow() > 1) {
                const cValues = cSheet.getDataRange().getValues();
                const cHeaders = cValues[0] || [];
                const cPostIdx = cHeaders.indexOf("Post_ID");
                const cStatusIdx = cHeaders.indexOf("Status");
                const cRows = [];
                const cOpIdByRow = {};
                for (let i = 1; i < cValues.length; i++) {
                    if (cStatusIdx !== -1 && isRowDeleted_(cValues[i][cStatusIdx])) continue;
                    const pid = String(cValues[i][cPostIdx]).trim();
                    if (opIdByPost[pid]) {
                        cRows.push(i + 1);
                        cOpIdByRow[i + 1] = opIdByPost[pid];
                    }
                }
                markRowsSoftDeleted_(cSheet, cRows, { deletedAt: deletedAt, deletedBy: "teacher_admin", opId: firstOpId, opIdByRow: cOpIdByRow, rootRowSet: {}, values: cValues });
            }
            for (let k = 0; k < targets.length; k++) {
                results.push({ postId: targets[k].id, success: true, changed: true, opId: opIdByPost[targets[k].id] });
            }
            changedCount += targets.length;
            shareTargets = files;
        }

        if (changedCount > 0) {
            SpreadsheetApp.flush();
            /* 고정·고정 해제는 글 수·주제·승인 상태를 바꾸지 않으므로 로비 집계 캐시는 지키고 보드 캐시·버전만 바꾼다. */
            invalidateContentWriteCaches_(boardId, { postsMeta: op !== "pin" && op !== "unpin" });
            // [v1.7.0] 휴지통으로 보낸 글의 첨부 공유를 끌 대상 판정(Drive 호출은 잠금 밖에서)
            if (op === "trash") shareActiveRefs = judgeActiveRefsForShare_(shareTargets);
        }
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    const okCount = results.filter(function (r) { return r.success; }).length;
    const out = { success: true, op: op, results: results, okCount: okCount, failCount: results.length - okCount, changedCount: changedCount };
    if (renumbered) out.renumbered = true;
    if (op === "trash" && shareTargets.length > 0) {
        const shareResult = unshareDriveFilesIfUnused_(shareTargets, {
            boardId: boardId,
            opId: firstOpId,
            activeRefs: shareActiveRefs
        });
        appendDriveShareWarning_(out, shareResult);
    }
    return JSONResponse_(out);
}

/**
 * [2026-11-27] M4 승인 대기 글 승인/반려 (관리자 전용, approvePost).
 * approve -> Approval=Approved, reject -> M3 소프트 삭제(Deleted_By=teacher_admin).
 */
function handleApprovePost_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const targetPostId = String((data && data.postId) || "").trim();
    const decision = String((data && data.decision) || "").trim().toLowerCase();
    if (decision !== "approve" && decision !== "reject") {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "decision은 approve 또는 reject여야 합니다." });
    }

    let targetBoardId = "";
    let rejectedOpId = "";
    let shareTargets = [];
    let shareActiveRefs = null;
    const lockRes = withScriptAndCommentLock_(function () {
        const postMeta = findActivePostMetaById_(targetPostId, requestBoardId_(data));
        if (!postMeta) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "게시글을 찾을 수 없습니다." });
        }
        if (findActiveRowIndex_(getSheet_("Boards"), "Board_ID", postMeta.Board_ID) === -1) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }
        targetBoardId = postMeta.Board_ID;

        const sheet = contentSheet_("Posts", targetBoardId);
        if (decision === "approve") {
            const headers = ensureColumns_(sheet, POST_M4_COLUMNS);
            const approvalIdx = headers.indexOf("Approval");
            if (approvalIdx !== -1) {
                sheet.getRange(postMeta.rowIndex, approvalIdx + 1).setValue("Approved");
            }
        } else {
            const opId = "op_" + Utilities.getUuid();
            const deletedAt = new Date().toISOString();
            rejectedOpId = opId;
            const rootSet = {};
            rootSet[postMeta.rowIndex] = true;
            markRowsSoftDeleted_(sheet, [postMeta.rowIndex], {
                deletedAt: deletedAt,
                deletedBy: "teacher_admin",
                opId: opId,
                rootRowSet: rootSet
            });

            const cSheet = contentSheet_("Comments", targetBoardId);
            if (cSheet && cSheet.getLastRow() > 1) {
                const cValues = cSheet.getDataRange().getValues();
                const cHeaders = cValues[0] || [];
                const cPostIdx = cHeaders.indexOf("Post_ID");
                const cStatusIdx = cHeaders.indexOf("Status");
                const cRows = [];
                for (let i = 1; i < cValues.length; i++) {
                    if (cStatusIdx !== -1 && isRowDeleted_(cValues[i][cStatusIdx])) continue;
                    if (String(cValues[i][cPostIdx]).trim() === targetPostId) {
                        cRows.push(i + 1);
                    }
                }
                markRowsSoftDeleted_(cSheet, cRows, {
                    deletedAt: deletedAt,
                    deletedBy: "teacher_admin",
                    opId: opId,
                    rootRowSet: {}
                });
            }
        }
        SpreadsheetApp.flush();
        runBestEffortCacheSteps_("approvePost 커밋 후 캐시·버전 무효화", [
            function () { invalidatePostsMetaCache_(); },
            function () { clearCache_({ skipFlush: true, boardId: targetBoardId, lobbyCounts: true }); },
            function () { bumpBoardVersion_(targetBoardId); }
        ]);
        // [v1.7.0] 거절(휴지통)한 글의 첨부 공유를 끌 대상 판정(Drive 호출은 잠금 밖에서)
        if (decision === "reject") {
            shareTargets = [postMeta.File_ID];
            shareActiveRefs = judgeActiveRefsForShare_(shareTargets);
        }
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    const out = { success: true, decision: decision };
    if (decision === "approve") out.approval = "Approved";
    if (rejectedOpId) out.opId = rejectedOpId;
    if (decision === "reject") {
        const shareResult = unshareDriveFilesIfUnused_(shareTargets, {
            boardId: targetBoardId,
            opId: rejectedOpId,
            activeRefs: shareActiveRefs
        });
        appendDriveShareWarning_(out, shareResult);
    }
    return JSONResponse_(out);
}

/**
 * [2026-11-27] M4 주제 숨기기/보이기 (관리자 전용, setTopicHidden).
 */
function handleSetTopicHidden_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const boardId = String((data && data.boardId) || "").trim();
    const topicName = normalizeSheetText_(data && data.topicName);
    const hidden = Boolean(data && data.hidden);
    if (!boardId || !topicName) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "주제를 찾을 수 없습니다." });
    }

    const lockRes = withScriptLock_(function () {
        if (findActiveRowIndex_(getSheet_("Boards"), "Board_ID", boardId) === -1) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
        }
        const tSheet = getSheet_("Topics");
        const headers = ensureColumns_(tSheet, TOPIC_M4_COLUMNS);
        const values = tSheet.getDataRange().getValues();
        const bIdx = headers.indexOf("Board_ID");
        const tIdx = headers.indexOf("Topic_Name");
        const stIdx = headers.indexOf("Status");
        const hIdx = headers.indexOf("Is_Hidden");

        let matched = 0;
        for (let i = 1; i < values.length; i++) {
            if (stIdx !== -1 && isRowDeleted_(values[i][stIdx])) continue;
            if (String(values[i][bIdx]).trim() === boardId &&
                normalizeSheetText_(values[i][tIdx]) === topicName) {
                tSheet.getRange(i + 1, hIdx + 1).setValue(hidden ? "TRUE" : "FALSE");
                matched++;
            }
        }
        if (matched === 0) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "주제를 찾을 수 없습니다." });
        }
        SpreadsheetApp.flush();
        runBestEffortCacheSteps_("setTopicHidden 커밋 후 캐시·버전 무효화", [
            function () { invalidateTopicsMetaCache_(); },
            function () { clearCache_({ skipFlush: true, boardId: boardId }); },
            function () { bumpBoardVersion_(boardId); }
        ]);
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    return JSONResponse_({ success: true, isHidden: hidden });
}

/**
 * [2026-11-27] M5 교체·제거된 옛 File_ID 목록(쉼표 구분)에 중복 없이 추가한다.
 */
function appendReplacedFileId_(existingCsv, fileId) {
    const cleanNew = String(fileId || "").trim();
    const list = [];
    const seen = {};
    if (existingCsv) {
        const parts = String(existingCsv).split(",");
        for (let i = 0; i < parts.length; i++) {
            const p = String(parts[i] || "").trim();
            if (p && !seen[p]) {
                seen[p] = true;
                list.push(p);
            }
        }
    }
    if (cleanNew && !seen[cleanNew]) {
        list.push(cleanNew);
    }
    return list.join(",");
}

/**
 * [2026-11-27] M5 순수 JS http/https URL 파서 (GAS V8 환경 호환).
 * userinfo(@), 백슬래시(\), 잘못된 포트·호스트를 거부한다.
 */
function parseHttpUrl_(rawUrl) {
    const str = String(rawUrl || "");
    const match = str.match(/^(https?):\/\/([^\/?#]+)([^?#]*)(?:\?([^#]*))?(?:#(.*))?$/i);
    if (!match) return null;

    const protocol = match[1].toLowerCase();
    const authority = match[2];
    const pathname = match[3] || "/";
    const search = match[4] !== undefined ? match[4] : "";
    const hash = match[5] !== undefined ? match[5] : "";

    if (!authority || authority.indexOf("@") !== -1 || authority.indexOf("\\") !== -1) {
        return null;
    }

    let hostRaw = authority;
    let port = "";
    if (authority.charAt(0) === "[") {
        const closeBracket = authority.indexOf("]");
        if (closeBracket === -1) return null;
        hostRaw = authority.substring(0, closeBracket + 1);
        const rest = authority.substring(closeBracket + 1);
        if (rest !== "") {
            if (rest.charAt(0) !== ":") return null;
            port = rest.substring(1);
            if (!/^\d{1,5}$/.test(port) || Number(port) < 1 || Number(port) > 65535) return null;
        }
    } else {
        const colonIdx = authority.indexOf(":");
        if (colonIdx !== -1) {
            if (authority.indexOf(":", colonIdx + 1) !== -1) return null;
            hostRaw = authority.substring(0, colonIdx);
            port = authority.substring(colonIdx + 1);
            if (!/^\d{1,5}$/.test(port) || Number(port) < 1 || Number(port) > 65535) return null;
        }
    }

    const hostLower = hostRaw.toLowerCase();
    const hostNoTrailingDot = hostLower.replace(/\.+$/, "");
    if (!hostNoTrailingDot) return null;

    if (hostNoTrailingDot.charAt(0) !== "[") {
        if (hostNoTrailingDot.indexOf("..") !== -1 ||
            hostNoTrailingDot.charAt(0) === "." ||
            hostNoTrailingDot.charAt(0) === "-" ||
            hostNoTrailingDot.charAt(hostNoTrailingDot.length - 1) === "-") {
            return null;
        }
        if (/[\s<>"{}|^`\\]/.test(hostNoTrailingDot)) {
            return null;
        }
    }

    const normalizedUrl = protocol + "://" + authority + (match[3] || "") +
        (match[4] !== undefined ? ("?" + search) : "") +
        (match[5] !== undefined ? ("#" + hash) : "");

    return {
        url: normalizedUrl,
        protocol: protocol,
        authority: authority,
        host: hostNoTrailingDot,
        port: port,
        pathname: pathname,
        search: search,
        hash: hash
    };
}

/**
 * [2026-11-27] M5 링크 검증·정규화 (http/https만, 길이 2,000자 이하, 공백·제어문자 검증).
 */
function normalizeAndValidateLinkUrl_(rawUrl, options) {
    const allowEmpty = Boolean(options && options.allowEmpty);
    const cleaned = String(rawUrl === undefined || rawUrl === null ? "" : rawUrl)
        .replace(/^[\s\u0000-\u001F\u007F]+|[\s\u0000-\u001F\u007F]+$/g, "");

    if (cleaned === "") {
        if (allowEmpty) {
            return { ok: true, url: "", parsed: null };
        }
        return {
            ok: false,
            error: { success: false, code: "INVALID_INPUT", message: "유효한 링크 주소를 입력해 주세요." }
        };
    }

    if (/[\s\u0000-\u001F\u007F]/.test(cleaned)) {
        return {
            ok: false,
            error: { success: false, code: "INVALID_INPUT", message: "링크 주소에 공백이나 제어 문자를 포함할 수 없습니다." }
        };
    }

    if (cleaned.length > LINK_URL_MAX_LEN) {
        return {
            ok: false,
            error: { success: false, code: "INVALID_INPUT", message: "링크 주소는 2,000자 이하만 입력할 수 있습니다." }
        };
    }

    const parsed = parseHttpUrl_(cleaned);
    if (!parsed) {
        return {
            ok: false,
            error: { success: false, code: "INVALID_INPUT", message: "http 또는 https로 시작하는 올바른 링크 주소만 입력할 수 있습니다." }
        };
    }

    return { ok: true, url: parsed.url, parsed: parsed };
}

/**
 * [2026-11-27] M5 외부 미리보기 호출 거부 호스트 판별.
 * IP 주소(IPv4/IPv6/정수·16진·8진·축약 IP), localhost, *.local, *.internal, 사설·예약 대역 이름을 차단한다.
 */
function isForbiddenPreviewHost_(rawHost) {
    const host = String(rawHost || "").trim().toLowerCase().replace(/\.+$/, "");
    if (!host) return true;

    // IPv6 리터럴 및 콜론 포함 호스트
    if (host.charAt(0) === "[" || host.indexOf(":") !== -1) {
        return true;
    }

    // 단일 라벨(점 없음): localhost, metadata, intranet 등 사내/예약 이름 차단
    if (host.indexOf(".") === -1) {
        return true;
    }

    const labels = host.split(".");
    for (let i = 0; i < labels.length; i++) {
        if (!labels[i]) return true;
    }

    // 마지막 라벨이 숫자/16진/8진인 경우 모든 IPv4(표준·축약·정수·16진·8진) 표기를 차단
    const lastLabel = labels[labels.length - 1];
    if (/^(?:0x[0-9a-f]+|\d+)$/i.test(lastLabel)) {
        return true;
    }
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
        return true;
    }

    const forbiddenExact = {
        "localhost": true,
        "localhost.localdomain": true,
        "ip6-localhost": true,
        "ip6-loopback": true,
        "metadata.google.internal": true,
        "metadata.goog": true,
        "instance-data": true,
        "nip.io": true,
        "sslip.io": true,
        "xip.io": true,
        "localtest.me": true,
        "lvh.me": true
    };
    if (forbiddenExact[host]) {
        return true;
    }

    const forbiddenSuffixes = [
        ".localhost",
        ".local",
        ".internal",
        ".localdomain",
        ".home.arpa",
        ".arpa",
        ".lan",
        ".home",
        ".corp",
        ".intranet",
        ".private",
        ".nip.io",
        ".sslip.io",
        ".xip.io",
        ".localtest.me",
        ".lvh.me"
    ];
    for (let i = 0; i < forbiddenSuffixes.length; i++) {
        const suf = forbiddenSuffixes[i];
        if (host.length > suf.length && host.substring(host.length - suf.length) === suf) {
            return true;
        }
    }

    return false;
}

/**
 * [2026-11-27] M5 임베드 허용 목록 판정 (YouTube 4형식, Google Docs 4종, 그 외 web).
 * 호스트는 정확히 일치할 때만 허용해 유사 도메인(youtube.com.evil.example 등) 우회를 차단한다.
 */
function detectLinkEmbed_(rawUrl) {
    const parsed = parseHttpUrl_(rawUrl);
    if (!parsed) {
        return { kind: "web", embedUrl: "" };
    }
    const host = parsed.host;
    const pathname = parsed.pathname || "/";
    const search = parsed.search || "";

    // 1. YouTube (허용 호스트 정확 일치 + 11자 ID 엄격 검증)
    const ytMainHosts = {
        "youtube.com": true,
        "www.youtube.com": true,
        "m.youtube.com": true,
        "music.youtube.com": true,
        "youtube-nocookie.com": true,
        "www.youtube-nocookie.com": true
    };
    const ytShortHosts = {
        "youtu.be": true,
        "www.youtu.be": true
    };
    const ytIdPattern = /^[A-Za-z0-9_-]{11}$/;

    if (ytShortHosts[host]) {
        const mShort = pathname.match(/^\/([A-Za-z0-9_-]{11})(?:\/)?$/);
        if (mShort && ytIdPattern.test(mShort[1])) {
            return { kind: "youtube", embedUrl: "https://www.youtube-nocookie.com/embed/" + mShort[1] };
        }
        return { kind: "web", embedUrl: "" };
    }

    if (ytMainHosts[host]) {
        if (pathname === "/watch" || pathname === "/watch/") {
            const params = search.split("&");
            for (let i = 0; i < params.length; i++) {
                const eqIdx = params[i].indexOf("=");
                if (eqIdx === -1) continue;
                const k = params[i].substring(0, eqIdx);
                if (k === "v") {
                    let vVal = params[i].substring(eqIdx + 1);
                    try { vVal = decodeURIComponent(vVal); } catch (e) {}
                    if (ytIdPattern.test(vVal)) {
                        return { kind: "youtube", embedUrl: "https://www.youtube-nocookie.com/embed/" + vVal };
                    }
                    return { kind: "web", embedUrl: "" };
                }
            }
            return { kind: "web", embedUrl: "" };
        }
        const mShortsOrEmbed = pathname.match(/^\/(?:shorts|embed)\/([A-Za-z0-9_-]{11})(?:\/)?$/);
        if (mShortsOrEmbed && ytIdPattern.test(mShortsOrEmbed[1])) {
            return { kind: "youtube", embedUrl: "https://www.youtube-nocookie.com/embed/" + mShortsOrEmbed[1] };
        }
        return { kind: "web", embedUrl: "" };
    }

    // 2. Google 문서·슬라이드·시트·설문 (docs.google.com 정확 일치)
    if (host === "docs.google.com") {
        const normalizedPath = pathname.replace(/^\/u\/\d+(?=\/)/, "");
        const mFormPub = normalizedPath.match(/^\/forms\/d\/e\/([A-Za-z0-9_-]{5,128})(?:\/.*)?$/);
        if (mFormPub) {
            return { kind: "gdocs", embedUrl: "https://docs.google.com/forms/d/e/" + mFormPub[1] + "/viewform?embedded=true" };
        }
        const mFormDirect = normalizedPath.match(/^\/forms\/d\/([A-Za-z0-9_-]{5,128})(?:\/.*)?$/);
        if (mFormDirect) {
            return { kind: "gdocs", embedUrl: "https://docs.google.com/forms/d/" + mFormDirect[1] + "/viewform?embedded=true" };
        }
        const mDoc = normalizedPath.match(/^\/(document|spreadsheets|presentation)\/d\/([A-Za-z0-9_-]{5,128})(?:\/.*)?$/);
        if (mDoc) {
            const docType = mDoc[1];
            const docId = mDoc[2];
            const suffix = docType === "presentation" ? "/embed" : "/preview";
            return { kind: "gdocs", embedUrl: "https://docs.google.com/" + docType + "/d/" + docId + suffix };
        }
        return { kind: "web", embedUrl: "" };
    }

    return { kind: "web", embedUrl: "" };
}

/**
 * [2026-11-27] M5 HTML 엔티티 디코더 (명명·10진·16진 엔티티 해제).
 */
function decodeHtmlEntities_(str) {
    if (!str) return "";
    const namedMap = {
        "amp": "&",
        "lt": "<",
        "gt": ">",
        "quot": "\"",
        "apos": "'",
        "nbsp": " ",
        "copy": "\u00A9",
        "reg": "\u00AE",
        "mdash": "\u2014",
        "ndash": "\u2013",
        "hellip": "\u2026",
        "middot": "\u00B7"
    };
    return String(str).replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, function (match, body) {
        if (body.charAt(0) === "#") {
            let code = NaN;
            if (body.charAt(1) === "x" || body.charAt(1) === "X") {
                code = parseInt(body.substring(2), 16);
            } else {
                code = parseInt(body.substring(1), 10);
            }
            if (isNaN(code) || code < 32 || code === 127 || (code >= 0xD800 && code <= 0xDFFF) || code > 0x10FFFF) {
                return " ";
            }
            try {
                return String.fromCodePoint(code);
            } catch (e) {
                return " ";
            }
        }
        const lower = body.toLowerCase();
        return Object.prototype.hasOwnProperty.call(namedMap, lower) ? namedMap[lower] : match;
    });
}

/**
 * [2026-11-27] M5 미리보기 평문화: 태그·스크립트 제거 -> 엔티티 해제 -> 태그·꺾쇠 재제거 -> 공백 정리 -> 길이 상한.
 * 응답·저장 문자열에 HTML 태그가 남지 않도록 보장한다.
 */
function sanitizePreviewPlainText_(raw, maxLen) {
    if (raw === undefined || raw === null) return "";
    let s = String(raw);
    // 1차: 원본 HTML의 script/style 블록 및 태그 제거
    s = s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ");
    s = s.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ");
    s = s.replace(/<[^>]*>/g, " ");
    // 2차: HTML 엔티티 해제 후, 엔티티로 인코딩되어 있던 태그(&lt;script&gt; 등) 재제거
    s = decodeHtmlEntities_(s);
    s = s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ");
    s = s.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ");
    s = s.replace(/<[^>]*>?/g, " ");
    s = s.replace(/[<>]/g, "");
    // 제어문자 및 연속 공백 정리
    s = s.replace(/[\u0000-\u001F\u007F]+/g, " ").replace(/\s+/g, " ").trim();
    if (typeof maxLen === "number" && maxLen > 0 && s.length > maxLen) {
        s = s.substring(0, maxLen).trim();
    }
    return s;
}

/**
 * [2026-11-27] M5 미리보기 이미지 URL 검증 (http/https만, 금지 호스트 거부, 2,000자 이하).
 */
function sanitizePreviewImageUrl_(rawImg, baseParsed) {
    if (!rawImg) return "";
    let candidate = decodeHtmlEntities_(String(rawImg))
        .replace(/^[\s\u0000-\u001F\u007F]+|[\s\u0000-\u001F\u007F]+$/g, "");
    if (!candidate) return "";

    if (baseParsed) {
        if (candidate.indexOf("//") === 0) {
            candidate = baseParsed.protocol + ":" + candidate;
        } else if (candidate.charAt(0) === "/") {
            candidate = baseParsed.protocol + "://" + baseParsed.authority + candidate;
        }
    }

    const validated = normalizeAndValidateLinkUrl_(candidate, { allowEmpty: false });
    if (!validated.ok || !validated.parsed) return "";
    if (isForbiddenPreviewHost_(validated.parsed.host)) return "";
    return validated.url;
}

/**
 * URL 기준 기본 제목 생성 (비 HTML 응답 또는 메타/제목 누락 시 사용).
 */
function buildFallbackTitleFromUrl_(parsed) {
    if (!parsed) return "";
    let label = parsed.host || "";
    if (parsed.pathname && parsed.pathname !== "/") {
        let pathPart = parsed.pathname;
        try { pathPart = decodeURIComponent(pathPart); } catch (e) {}
        label = label + pathPart;
    }
    return sanitizePreviewPlainText_(label, LINK_TITLE_MAX_LEN);
}

/**
 * 응답 HTML 본문을 앞 300KB 이하로 절단한다.
 */
function truncateHtmlToMaxBytes_(rawText, maxBytes) {
    const str = String(rawText || "");
    if (str.length === 0) return "";
    let cut = str.length > maxBytes ? str.substring(0, maxBytes) : str;
    // 비ASCII 문자가 포함된 경우 UTF-8 바이트 기준으로도 maxBytes 이하 보장
    if (/[^\x00-\x7f]/.test(cut)) {
        try {
            let bytesLen = stringToUtf8Bytes_(cut).length;
            if (bytesLen > maxBytes) {
                let lo = 0;
                let hi = cut.length;
                while (lo < hi) {
                    const mid = Math.ceil((lo + hi) / 2);
                    if (stringToUtf8Bytes_(cut.substring(0, mid)).length <= maxBytes) {
                        lo = mid;
                    } else {
                        hi = mid - 1;
                    }
                }
                cut = cut.substring(0, lo);
            }
        } catch (e) {}
    }
    return cut;
}

/**
 * HTML 앞 300KB에서 OG 메타·meta description·title을 파싱해 평문 preview 객체를 생성한다.
 */
function parseHtmlLinkPreview_(htmlRaw, parsedUrl, embed) {
    const truncated = truncateHtmlToMaxBytes_(htmlRaw, LINK_PREVIEW_MAX_BYTES);
    // 주석·스크립트·스타일 제거 후 메타/제목 파싱
    const cleaned = truncated
        .replace(/<!--[\s\S]*?-->/g, " ")
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
        .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " ");

    const metaMap = {};
    const metaTagRe = /<meta\b(?:"[^"]*"|'[^']*'|[^>"'])*>/gi;
    let tagMatch;
    while ((tagMatch = metaTagRe.exec(cleaned)) !== null) {
        const tagStr = tagMatch[0];
        const attrs = {};
        const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;
        let attrMatch;
        while ((attrMatch = attrRe.exec(tagStr)) !== null) {
            const attrName = attrMatch[1].toLowerCase();
            const attrVal = attrMatch[2] !== undefined ? attrMatch[2]
                : (attrMatch[3] !== undefined ? attrMatch[3] : (attrMatch[4] || ""));
            attrs[attrName] = attrVal;
        }
        const key = String(attrs.property || attrs.name || "").trim().toLowerCase();
        const content = attrs.content;
        if (key && content !== undefined && metaMap[key] === undefined) {
            metaMap[key] = content;
        }
    }

    let rawTitleTag = "";
    const titleMatch = cleaned.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    if (titleMatch && titleMatch[1]) {
        rawTitleTag = titleMatch[1];
    }

    const title = sanitizePreviewPlainText_(metaMap["og:title"] || rawTitleTag, LINK_TITLE_MAX_LEN) ||
        buildFallbackTitleFromUrl_(parsedUrl);
    const description = sanitizePreviewPlainText_(metaMap["og:description"] || metaMap["description"] || "", LINK_DESC_MAX_LEN);
    const image = sanitizePreviewImageUrl_(metaMap["og:image"] || "", parsedUrl);
    const site = sanitizePreviewPlainText_(metaMap["og:site_name"] || parsedUrl.host, LINK_SITE_MAX_LEN);

    return {
        url: parsedUrl.url,
        title: title,
        description: description,
        image: image,
        site: site,
        kind: embed.kind,
        embedUrl: embed.embedUrl || ""
    };
}

/**
 * [2026-11-27] M5 리다이렉트 Location 헤더를 현재 URL 기준으로 해석하고 호스트 안전성을 재검증한다.
 * http/https 외 스킴·잘못된 URL·금지 호스트면 null을 반환해 추적을 중단한다.
 */
function resolveRedirectLocationUrl_(rawLocation, currentParsed) {
    if (!rawLocation || !currentParsed) return null;
    const loc = String(rawLocation).replace(/^[\s\u0000-\u001F\u007F]+|[\s\u0000-\u001F\u007F]+$/g, "");
    if (!loc || /[\s\u0000-\u001F\u007F]/.test(loc)) return null;

    let candidate = "";
    if (/^https?:\/\//i.test(loc)) {
        candidate = loc;
    } else if (loc.indexOf("//") === 0) {
        candidate = currentParsed.protocol + ":" + loc;
    } else if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(loc)) {
        // http/https 외 스킴(javascript:, file:, ftp: 등) 거부
        return null;
    } else if (loc.charAt(0) === "/") {
        candidate = currentParsed.protocol + "://" + currentParsed.authority + loc;
    } else if (loc.charAt(0) === "?") {
        candidate = currentParsed.protocol + "://" + currentParsed.authority + (currentParsed.pathname || "/") + loc;
    } else if (loc.charAt(0) === "#") {
        candidate = currentParsed.protocol + "://" + currentParsed.authority + (currentParsed.pathname || "/") +
            (currentParsed.search ? ("?" + currentParsed.search) : "") + loc;
    } else {
        const curPath = currentParsed.pathname || "/";
        const baseDir = curPath.substring(0, curPath.lastIndexOf("/") + 1);
        const qIdx = loc.indexOf("?");
        const hIdx = loc.indexOf("#");
        let splitIdx = -1;
        if (qIdx !== -1 && hIdx !== -1) splitIdx = Math.min(qIdx, hIdx);
        else splitIdx = qIdx !== -1 ? qIdx : hIdx;
        const relPath = splitIdx !== -1 ? loc.substring(0, splitIdx) : loc;
        const suffix = splitIdx !== -1 ? loc.substring(splitIdx) : "";
        const rawSegs = (baseDir + relPath).split("/");
        const resolvedSegs = [];
        for (let i = 0; i < rawSegs.length; i++) {
            const seg = rawSegs[i];
            if (seg === "" || seg === ".") continue;
            if (seg === "..") {
                if (resolvedSegs.length > 0) resolvedSegs.pop();
            } else {
                resolvedSegs.push(seg);
            }
        }
        const trailingSlash = relPath.endsWith("/") && resolvedSegs.length > 0 ? "/" : "";
        candidate = currentParsed.protocol + "://" + currentParsed.authority + "/" + resolvedSegs.join("/") + trailingSlash + suffix;
    }

    const validated = normalizeAndValidateLinkUrl_(candidate, { allowEmpty: false });
    if (!validated.ok || !validated.parsed) return null;
    if (isForbiddenPreviewHost_(validated.parsed.host)) return null;
    return validated.parsed;
}

/**
 * 응답 헤더 객체에서 지정 이름(대소문자 무시)의 첫 번째 값을 추출한다.
 */
function getResponseHeaderIgnoreCase_(resp, headerNameLower) {
    const headersObj = typeof resp.getAllHeaders === "function"
        ? resp.getAllHeaders()
        : (typeof resp.getHeaders === "function" ? resp.getHeaders() : {});
    if (!headersObj || typeof headersObj !== "object") return "";
    for (const hk in headersObj) {
        if (String(hk).toLowerCase() === headerNameLower) {
            const rawHeader = headersObj[hk];
            return String(Array.isArray(rawHeader) ? rawHeader[0] : rawHeader || "").trim();
        }
    }
    return "";
}

/**
 * [2026-11-27] M5 링크 미리보기 세션별 시도 제한 (분당 10회, 6시간당 200회).
 * getLinkPreview와 addPost/editPost의 링크 미리보기 생성이 동일한 제한을 공유한다.
 * 모든 CacheService.put TTL은 GAS 상한인 21600초 이하로 유지한다.
 */
function consumePreviewRateLimit_(userId) {
    const uid = String(userId || "anon").trim();
    const cache = CacheService.getScriptCache();
    const now = Date.now();
    const windows = [
        { key: "RL_PREVIEW_" + uid, max: LINK_PREVIEW_RL_MIN_MAX, winSec: LINK_PREVIEW_RL_MIN_WINDOW_SEC },
        { key: "RL_PREVIEW_6H_" + uid, max: LINK_PREVIEW_RL_6H_MAX, winSec: LINK_PREVIEW_RL_6H_WINDOW_SEC }
    ];

    const entries = [];
    for (let i = 0; i < windows.length; i++) {
        const w = windows[i];
        let entry = null;
        const raw = cache.get(w.key);
        if (raw) {
            try { entry = JSON.parse(raw); } catch (e) { entry = null; }
        }
        if (entry && entry.resetAt && now >= entry.resetAt) {
            entry = null;
        }
        if (entry && (Number(entry.count) || 0) >= w.max) {
            const remaining = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
            return { allowed: false, retryAfterSec: remaining };
        }
        entries.push({ w: w, entry: entry });
    }

    for (let i = 0; i < entries.length; i++) {
        const w = entries[i].w;
        let entry = entries[i].entry;
        if (!entry) {
            entry = { count: 1, resetAt: now + w.winSec * 1000 };
        } else {
            entry.count = (Number(entry.count) || 0) + 1;
        }
        const ttl = Math.min(SESSION_TTL_SEC, Math.max(1, Math.ceil((entry.resetAt - now) / 1000)));
        try {
            cache.put(w.key, JSON.stringify(entry), ttl);
        } catch (e) {}
    }

    return { allowed: true, retryAfterSec: 0 };
}

/**
 * [2026-11-27] M5 링크 미리보기 조회 내부 함수 (잠금 밖 호출 전용).
 * followRedirects:false + Location 수동 추적(최대 3회, 매 단계 호스트 재검사),
 * 성공 6시간(CacheService 최대)·실패 10분 캐시, 300KB 상한, 비 HTML 제목 폴백, 금지 호스트 차단.
 */
function fetchLinkPreviewInternal_(validatedLink, options) {
    const cacheOnly = Boolean(options && options.cacheOnly);
    const parsed = validatedLink && validatedLink.parsed;
    if (!parsed) {
        return { ok: false, forbiddenHost: false, preview: null };
    }
    const embed = detectLinkEmbed_(parsed.url);
    const fallbackPreview = {
        url: parsed.url,
        title: buildFallbackTitleFromUrl_(parsed),
        description: "",
        image: "",
        site: sanitizePreviewPlainText_(parsed.host, LINK_SITE_MAX_LEN),
        kind: embed.kind,
        embedUrl: embed.embedUrl || ""
    };

    if (isForbiddenPreviewHost_(parsed.host)) {
        return { ok: false, forbiddenHost: true, preview: null };
    }

    const cache = CacheService.getScriptCache();
    const urlHash = bytesToHex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, parsed.url)).substring(0, 32);
    const cacheKey = "LP_" + urlHash;
    const now = Date.now();

    const cachedRaw = cache.get(cacheKey);
    if (cachedRaw) {
        try {
            const cachedObj = JSON.parse(cachedRaw);
            if (cachedObj && (!cachedObj.expiresAt || now < cachedObj.expiresAt)) {
                if (cachedObj.ok && cachedObj.preview) {
                    // embedUrl은 항상 현재 규칙으로 재계산
                    const pCopy = {
                        url: parsed.url,
                        title: sanitizePreviewPlainText_(cachedObj.preview.title, LINK_TITLE_MAX_LEN),
                        description: sanitizePreviewPlainText_(cachedObj.preview.description, LINK_DESC_MAX_LEN),
                        image: sanitizePreviewImageUrl_(cachedObj.preview.image, parsed),
                        site: sanitizePreviewPlainText_(cachedObj.preview.site, LINK_SITE_MAX_LEN),
                        kind: embed.kind,
                        embedUrl: embed.embedUrl || ""
                    };
                    return { ok: true, cached: true, preview: pCopy };
                }
                return { ok: false, cached: true, preview: fallbackPreview };
            }
        } catch (e) {}
    }
    // [성능·횟수 제한] 캐시만 확인하는 호출은 외부 사이트에 요청하지 않는다.
    if (cacheOnly) {
        return { ok: false, cached: false, cacheMiss: true, preview: null };
    }

    let fetchedPreview = null;
    try {
        let currentParsed = parsed;
        for (let hop = 0; hop <= LINK_PREVIEW_MAX_REDIRECTS; hop++) {
            if (isForbiddenPreviewHost_(currentParsed.host)) {
                fetchedPreview = null;
                break;
            }
            const resp = UrlFetchApp.fetch(currentParsed.url, {
                muteHttpExceptions: true,
                followRedirects: false,
                method: "get"
            });
            const code = typeof resp.getResponseCode === "function" ? Number(resp.getResponseCode()) : 0;

            if (code === 301 || code === 302 || code === 303 || code === 307 || code === 308) {
                if (hop >= LINK_PREVIEW_MAX_REDIRECTS) {
                    fetchedPreview = null;
                    break;
                }
                const locHeader = getResponseHeaderIgnoreCase_(resp, "location");
                const nextParsed = resolveRedirectLocationUrl_(locHeader, currentParsed);
                if (!nextParsed) {
                    fetchedPreview = null;
                    break;
                }
                currentParsed = nextParsed;
                continue;
            }

            if (code >= 200 && code < 300) {
                const rawCt = getResponseHeaderIgnoreCase_(resp, "content-type");
                const contentType = rawCt.split(";")[0].trim().toLowerCase();
                if (contentType === "text/html") {
                    const bodyText = typeof resp.getContentText === "function" ? resp.getContentText() : "";
                    const parsedHtml = parseHtmlLinkPreview_(bodyText, currentParsed, embed);
                    // 원래 요청 URL과 임베드 판정 유지
                    parsedHtml.url = parsed.url;
                    parsedHtml.kind = embed.kind;
                    parsedHtml.embedUrl = embed.embedUrl || "";
                    fetchedPreview = parsedHtml;
                } else {
                    fetchedPreview = fallbackPreview;
                }
            }
            break;
        }
    } catch (err) {
        fetchedPreview = null;
    }

    if (fetchedPreview) {
        const entryJson = JSON.stringify({
            ok: true,
            preview: fetchedPreview,
            expiresAt: now + LINK_PREVIEW_OK_TTL_SEC * 1000
        });
        try {
            cache.put(cacheKey, entryJson, LINK_PREVIEW_OK_TTL_SEC);
        } catch (e) {}
        return { ok: true, cached: false, preview: fetchedPreview };
    }

    const failJson = JSON.stringify({
        ok: false,
        expiresAt: now + LINK_PREVIEW_FAIL_TTL_SEC * 1000
    });
    try {
        cache.put(cacheKey, failJson, LINK_PREVIEW_FAIL_TTL_SEC);
    } catch (e) {}
    return { ok: false, cached: false, preview: fallbackPreview };
}

/**
 * addPost/editPost 저장용 링크 객체 생성.
 * getLinkPreview와 동일한 속도 제한(분당 10회·6시간당 200회)을 소비하며,
 * 제한 초과·금지 호스트·미리보기 실패 시에도 글 저장을 막지 않고 URL·kind만 반환한다.
 */
function resolveLinkDataForSave_(validatedLink, actorId) {
    const embed = detectLinkEmbed_(validatedLink.url);
    const urlOnly = {
        url: validatedLink.url,
        title: "",
        description: "",
        image: "",
        site: "",
        kind: embed.kind,
        embedUrl: embed.embedUrl || ""
    };
    if (!validatedLink.parsed || isForbiddenPreviewHost_(validatedLink.parsed.host)) {
        return urlOnly;
    }
    // [성능·횟수 제한] 글을 쓰는 동안 화면이 이미 받아 둔 미리보기(캐시)가 있으면 그대로 쓴다.
    // 이때는 사용 횟수 제한(분당 10회)을 쓰지 않고 외부 요청도 하지 않는다.
    const cachedOnly = fetchLinkPreviewInternal_(validatedLink, { cacheOnly: true });
    if (cachedOnly && cachedOnly.cached) {
        return (cachedOnly.ok && cachedOnly.preview) ? cachedOnly.preview : urlOnly;
    }
    perfNote_("linkPreviewCacheMiss", 1);
    const rl = consumePreviewRateLimit_(actorId || "anon");
    if (!rl.allowed) {
        return urlOnly;
    }
    const res = fetchLinkPreviewInternal_(validatedLink);
    if (res.ok && res.preview) {
        return res.preview;
    }
    return urlOnly;
}

/**
 * 시트의 Posts 행에서 getBoardData 응답용 link 객체를 생성한다.
 * embedUrl은 시트에 저장하지 않고 Link_URL에서 매 응답 재계산한다.
 */
function buildPostLinkObjectFromRow_(postRow) {
    if (!postRow) return null;
    const rawUrl = normalizeSheetText_(postRow.Link_URL);
    if (!rawUrl) return null;
    const validated = normalizeAndValidateLinkUrl_(rawUrl, { allowEmpty: false });
    if (!validated.ok || !validated.parsed) return null;
    const embed = detectLinkEmbed_(validated.url);
    return {
        url: validated.url,
        title: sanitizePreviewPlainText_(postRow.Link_Title, LINK_TITLE_MAX_LEN),
        description: sanitizePreviewPlainText_(postRow.Link_Description, LINK_DESC_MAX_LEN),
        image: sanitizePreviewImageUrl_(postRow.Link_Image, validated.parsed),
        site: sanitizePreviewPlainText_(postRow.Link_Site, LINK_SITE_MAX_LEN),
        kind: embed.kind,
        embedUrl: embed.embedUrl || ""
    };
}

/**
 * [2026-11-27] M5 링크 미리보기 조회 핸들러 (getLinkPreview).
 * 세션 필수(게스트 포함), 쓰기 정책 미적용, 금지 호스트 차단, 분당 10회·일당 200회 속도 제한.
 */
function handleGetLinkPreview_(data) {
    const auth = resolveWriteSession_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const validated = normalizeAndValidateLinkUrl_(data && data.url, { allowEmpty: false });
    if (!validated.ok) {
        return JSONResponse_(validated.error);
    }

    if (isForbiddenPreviewHost_(validated.parsed.host)) {
        return JSONResponse_({
            success: false,
            code: "INVALID_INPUT",
            message: "내부 주소나 IP 주소는 미리보기를 조회할 수 없습니다."
        });
    }

    const actorId = resolveAuthorFromSession_(auth).authorId || "anon";
    const rl = consumePreviewRateLimit_(actorId);
    if (!rl.allowed) {
        return JSONResponse_({
            success: false,
            code: "RATE_LIMITED",
            retryAfterSec: rl.retryAfterSec,
            message: "링크 미리보기 요청이 너무 많습니다. 잠시 후 다시 시도해 주세요."
        });
    }

    const res = fetchLinkPreviewInternal_(validated);
    if (!res.ok) {
        return JSONResponse_({
            success: false,
            code: "FETCH_FAILED",
            message: "링크 정보를 가져오지 못했습니다.",
            preview: res.preview
        });
    }

    return JSONResponse_({
        success: true,
        preview: res.preview
    });
}

/**
 * [2026-11-27] M6 학생 이름 검증 (길이 1~40자, 제어문자·꺾쇠 금지).
 */
function validateStudentName_(rawName) {
    const name = String(rawName || "").trim();
    if (!name) {
        return { ok: false, reason: "이름이 비어 있습니다." };
    }
    if (name.length > 40) {
        return { ok: false, reason: "이름은 40자 이하만 입력할 수 있습니다." };
    }
    if (/[\u0000-\u001F\u007F<>]/.test(name)) {
        return { ok: false, reason: "이름에 허용되지 않는 문자가 포함되어 있습니다." };
    }
    return { ok: true, name: name };
}

/**
 * [2026-11-27] M6 임시 비밀번호 생성: 6자리, 헷갈리는 글자(0/O, 1/l/I) 제외 소문자+숫자, Utilities.getUuid 기반 난수.
 */
function generateTempPassword_() {
    const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
    const seed = Utilities.getUuid() + ":" + Utilities.getUuid() + ":" + Date.now();
    const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, seed);
    let pw = "";
    for (let i = 0; i < 6; i++) {
        const b = digest[i] & 0xff;
        pw += alphabet.charAt(b % alphabet.length);
    }
    return pw;
}

/**
 * [2026-11-27] M6 학생 명단 일괄 등록 핸들러 (관리자 전용, bulkRegisterStudents).
 * 최대 100명, 중복(기존 활성·요청 내) 건너뜀, 평문 저장(첫 로그인 시 PBKDF2 자동 변환).
 * 임시 비밀번호는 이 응답에서만 반환한다.
 */
function handleBulkRegisterStudents_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    if (!data || !Array.isArray(data.lines)) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "등록할 학생 이름 목록(lines 배열)이 필요합니다." });
    }
    if (data.lines.length > 500) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "한 번에 최대 100명까지 등록할 수 있습니다." });
    }

    const parsedEntries = [];
    for (let i = 0; i < data.lines.length; i++) {
        const trimmed = String(data.lines[i] === undefined || data.lines[i] === null ? "" : data.lines[i]).trim();
        if (!trimmed) continue;
        parsedEntries.push({ line: i + 1, name: trimmed });
    }

    if (parsedEntries.length > BULK_REGISTER_MAX_LINES) {
        return JSONResponse_({
            success: false,
            code: "INVALID_INPUT",
            message: "한 번에 최대 " + BULK_REGISTER_MAX_LINES + "명까지 등록할 수 있습니다."
        });
    }

    const results = [];
    const lockRes = withScriptLock_(function () {
        const sheet = getSheet_("Users");
        if (!sheet) {
            return JSONResponse_({ success: false, message: "Users 시트를 찾을 수 없습니다." });
        }
        const values = sheet.getDataRange().getValues();
        const headers = values[0] || ["User_ID", "User_Name", "Password", "Role", "Created_At"];
        const nameIdx = headers.indexOf("User_Name");
        const statusIdx = headers.indexOf("Status");

        const existingNames = {};
        if (nameIdx !== -1) {
            for (let i = 1; i < values.length; i++) {
                if (statusIdx !== -1 && isRowDeleted_(values[i][statusIdx])) continue;
                const existingName = normalizeSheetText_(values[i][nameIdx]);
                if (existingName) existingNames[existingName] = true;
            }
        }

        const batchSeen = {};
        const rowsToAppend = [];
        const nowIso = new Date().toISOString();

        for (let i = 0; i < parsedEntries.length; i++) {
            const entry = parsedEntries[i];
            const check = validateStudentName_(entry.name);
            if (!check.ok) {
                results.push({
                    line: entry.line,
                    name: entry.name,
                    status: "invalid",
                    reason: check.reason
                });
                continue;
            }
            const cleanName = check.name;
            if (existingNames[cleanName] || batchSeen[cleanName]) {
                results.push({
                    line: entry.line,
                    name: cleanName,
                    status: "exists"
                });
                continue;
            }

            batchSeen[cleanName] = true;
            const userId = "user_" + Utilities.getUuid();
            const tempPassword = generateTempPassword_();
            const rowDataObj = {
                "User_ID": userId,
                "User_Name": "'" + cleanName,
                "Password": "'" + tempPassword,
                "Role": "Participant",
                "Created_At": nowIso
            };
            rowsToAppend.push(headers.map(function (h) {
                return rowDataObj[h] !== undefined ? rowDataObj[h] : "";
            }));
            results.push({
                line: entry.line,
                name: cleanName,
                status: "created",
                userId: userId,
                tempPassword: tempPassword
            });
        }

        if (rowsToAppend.length > 0) {
            const startRow = sheet.getLastRow() + 1;
            sheet.getRange(startRow, 1, rowsToAppend.length, headers.length).setValues(rowsToAppend);
            SpreadsheetApp.flush();
            invalidateUsersCache_();
            bumpLobbyVersion_();
        }
        return null;
    });

    if (lockRes) {
        return lockRes;
    }

    return JSONResponse_({
        success: true,
        results: results
    });
}

/**
 * [2026-11-27] M6 학생 목록 조회 핸들러 (관리자 전용, listStudents).
 * 활성 학생 전체를 이름 순으로 반환하며, 허용 필드 4종(userId, userName, createdAt, postCount)만 포함한다.
 * postCount는 활성 보드의 활성 글 수(삭제 제외, 승인 대기 포함)로 exportStudentPortfolio와 일치한다.
 * [v1.23.0] includeRemoved: true면 명단에서 뺀 학생도 removed 배열(같은 필드 4종)로 함께 돌려준다.
 */
function handleListStudents_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const activeBoardSet = {};
    const boards = getSheetDataAsObjects_(getSheet_("Boards"));
    for (let i = 0; i < boards.length; i++) {
        if (!isRowActive_(boards[i].Status)) continue;
        const bid = String(boards[i].Board_ID || "").trim();
        if (bid) activeBoardSet[bid] = true;
    }

    const postCountByUser = {};
    const posts = readContentRows_("Posts");
    for (let i = 0; i < posts.length; i++) {
        const p = posts[i];
        if (!isRowActive_(p.Status)) continue;
        const bid = String(p.Board_ID || "").trim();
        if (!bid || !activeBoardSet[bid]) continue;
        const authorId = normalizeAuthorIdForCompare_(p.Author_ID);
        if (!authorId) continue;
        postCountByUser[authorId] = (postCountByUser[authorId] || 0) + 1;
    }

    const users = getSheetDataAsObjects_(getSheet_("Users"));
    const students = [];
    const removed = [];
    for (let i = 0; i < users.length; i++) {
        const u = users[i];
        const uid = normalizeSheetText_(u.User_ID);
        if (!uid) continue;
        const role = normalizeSheetText_(u.Role);
        if (role && role !== "Participant") continue;
        (isRowActive_(u.Status) ? students : removed).push({
            userId: uid,
            userName: normalizeSheetText_(u.User_Name),
            createdAt: normalizeSheetText_(u.Created_At),
            postCount: postCountByUser[uid] || 0
        });
    }

    const byName = function (a, b) {
        const cmp = a.userName.localeCompare(b.userName, "ko");
        if (cmp !== 0) return cmp;
        return a.userId.localeCompare(b.userId);
    };
    students.sort(byName);

    const out = { success: true, students: students };
    if (data && data.includeRemoved === true) out.removed = removed.sort(byName);
    return JSONResponse_(out);
}

/** 1부터 세는 열 번호를 시트 열 글자로 바꾼다. 예: 1 → A, 27 → AA */
function columnLetter_(colNumber) {
    let n = colNumber;
    let out = "";
    while (n > 0) {
        const rest = (n - 1) % 26;
        out = String.fromCharCode(65 + rest) + out;
        n = (n - 1 - rest) / 26;
    }
    return out;
}

/** 한 열의 여러 줄(1부터 세는 줄 번호, 오름차순)에 같은 값을 한 번에 쓴다. */
function setColumnValueInRows_(sheet, colNumber, rowNumbers, value) {
    if (!rowNumbers.length) return;
    const letter = columnLetter_(colNumber);
    const ranges = [];
    let start = rowNumbers[0];
    let end = start;
    for (let i = 1; i <= rowNumbers.length; i++) {
        if (i < rowNumbers.length && rowNumbers[i] === end + 1) {
            end = rowNumbers[i];
            continue;
        }
        ranges.push(letter + start + ":" + letter + end);
        start = end = rowNumbers[i];
    }
    sheet.getRangeList(ranges).setValue(value);
}

/**
 * 글·댓글 탭에서 이 학생이 쓴 줄의 이름 칸을 새 이름으로 바꾼다(휴지통에 있는 줄도: 되살렸을 때 새 이름이 보이게).
 * 바뀐 줄 수를 돌려주고, 바뀐 프로젝트 번호를 touchedBoards에 담는다.
 */
function renameAuthorInContent_(kind, nameColumn, userId, newName, touchedBoards) {
    let count = 0;
    allContentSheets_(kind).forEach(function (sheet) {
        const lastRow = sheet.getLastRow();
        if (lastRow < 2) return;
        const headers = readHeaderRow_(sheet);
        const authorIdx = headers.indexOf("Author_ID");
        const nameIdx = headers.indexOf(nameColumn);
        const boardIdx = headers.indexOf("Board_ID");
        if (authorIdx === -1 || nameIdx === -1) return;
        const readColumn = function (idx) {
            return idx === -1 ? null : sheet.getRange(2, idx + 1, lastRow - 1, 1).getValues();
        };
        const authors = readColumn(authorIdx);
        const names = readColumn(nameIdx);
        const boards = readColumn(boardIdx);
        const rows = [];
        for (let i = 0; i < authors.length; i++) {
            if (normalizeSheetText_(authors[i][0]) !== userId) continue;
            if (normalizeSheetText_(names[i][0]) === newName) continue;
            rows.push(i + 2);
            const bid = boards ? String(boards[i][0] || "").trim() : "";
            if (bid) touchedBoards[bid] = true;
        }
        setColumnValueInRows_(sheet, nameIdx + 1, rows, "'" + newName);
        count += rows.length;
    });
    return count;
}

/**
 * [v1.23.0] 학생 이름 바꾸기(교사 전용). 이미 올린 글과 댓글의 이름도 함께 바꾼다. 학생 번호(User_ID)와 비밀번호는 그대로.
 * 글을 먼저 바꾸고 명단을 나중에 바꾼다: 중간에 멈춰도 같은 이름으로 다시 저장하면 남은 줄이 마저 바뀐다.
 */
function handleRenameStudent_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }
    const userId = String((data && data.userId) || "").trim();
    if (!userId) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "학생을 찾을 수 없습니다." });
    }
    const check = validateStudentName_(data && data.newName);
    if (!check.ok) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: check.reason });
    }

    return withScriptAndCommentLock_(function () {
        const sheet = getSheet_("Users");
        const values = sheet ? sheet.getDataRange().getValues() : [[]];
        const headers = values[0] || [];
        const idIdx = headers.indexOf("User_ID");
        const nameIdx = headers.indexOf("User_Name");
        const statusIdx = headers.indexOf("Status");
        let targetRow = -1;
        let duplicate = false;
        for (let i = 1; i < values.length; i++) {
            if (statusIdx !== -1 && isRowDeleted_(values[i][statusIdx])) continue;
            if (normalizeSheetText_(values[i][idIdx]) === userId) targetRow = i + 1;
            else if (normalizeSheetText_(values[i][nameIdx]) === check.name) duplicate = true;
        }
        if (targetRow === -1) {
            return JSONResponse_({ success: false, code: "NOT_FOUND", message: "명단에서 학생을 찾을 수 없습니다. 창을 닫고 다시 열어 주세요." });
        }
        if (duplicate) {
            return JSONResponse_({
                success: false,
                code: "DUPLICATE_NAME",
                message: "'" + check.name + "' 학생이 이미 있어요. '" + check.name + "2'처럼 구분해 주세요."
            });
        }

        const touchedBoards = {};
        const postCount = renameAuthorInContent_("Posts", "Author_Name", userId, check.name, touchedBoards);
        const commentCount = renameAuthorInContent_("Comments", "Commenter_Name", userId, check.name, touchedBoards);
        if (normalizeSheetText_(values[targetRow - 1][nameIdx]) !== check.name) {
            sheet.getRange(targetRow, nameIdx + 1).setValue("'" + check.name);
        }
        SpreadsheetApp.flush();
        invalidateUsersCache_();
        Object.keys(touchedBoards).forEach(function (bid) {
            invalidateContentWriteCaches_(bid, { postsMeta: true });
        });
        bumpLobbyVersion_();
        return JSONResponse_({ success: true, userName: check.name, postCount: postCount, commentCount: commentCount });
    });
}

/**
 * [v1.23.0] 명단에서 빼기(active: false)·다시 넣기(active: true). 교사 전용, 여러 명을 한 번에.
 * 줄을 지우지 않고 Users의 Status 칸만 바꾼다. 글·댓글·비밀번호는 그대로라서 언제든 되돌릴 수 있다.
 * 다시 넣을 때 같은 이름의 지금 학생이 있으면 그 학생은 건너뛰고 skipped로 알린다(이름으로 로그인하므로 겹치면 안 됨).
 */
function handleSetStudentsActive_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }
    const wanted = {};
    (Array.isArray(data && data.userIds) ? data.userIds : []).forEach(function (raw) {
        const id = String(raw || "").trim();
        if (id) wanted[id] = true;
    });
    const wantedCount = Object.keys(wanted).length;
    if (!wantedCount || wantedCount > 1000 || typeof data.active !== "boolean") {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "학생을 골라 주세요." });
    }
    const active = data.active;

    return withScriptLock_(function () {
        const sheet = getSheet_("Users");
        if (!sheet) {
            return JSONResponse_({ success: false, message: "Users 시트를 찾을 수 없습니다." });
        }
        const headers = ensureColumns_(sheet, ["Status"]);
        const idIdx = headers.indexOf("User_ID");
        const nameIdx = headers.indexOf("User_Name");
        const roleIdx = headers.indexOf("Role");
        const statusIdx = headers.indexOf("Status");
        if (idIdx === -1 || nameIdx === -1 || statusIdx === -1) {
            return JSONResponse_({ success: false, message: "Users 시트 컬럼이 올바르지 않습니다." });
        }
        const values = sheet.getDataRange().getValues();
        const activeNames = {};
        for (let i = 1; i < values.length; i++) {
            if (!isRowDeleted_(values[i][statusIdx])) activeNames[normalizeSheetText_(values[i][nameIdx])] = true;
        }
        const rows = [];
        const changed = [];
        const skipped = [];
        for (let i = 1; i < values.length; i++) {
            const uid = normalizeSheetText_(values[i][idIdx]);
            if (!uid || !wanted[uid]) continue;
            const role = roleIdx === -1 ? "" : normalizeSheetText_(values[i][roleIdx]);
            if (role && role !== "Participant") continue;
            if (isRowDeleted_(values[i][statusIdx]) !== active) {
                changed.push(uid); // 이미 원하는 상태(다시 누른 경우)
                continue;
            }
            const name = normalizeSheetText_(values[i][nameIdx]);
            if (active) {
                if (activeNames[name]) {
                    skipped.push({ userId: uid, userName: name });
                    continue;
                }
                activeNames[name] = true;
            }
            rows.push(i + 1);
            changed.push(uid);
        }
        if (rows.length) {
            setColumnValueInRows_(sheet, statusIdx + 1, rows, active ? "Active" : "Deleted");
            SpreadsheetApp.flush();
            invalidateUsersCache_();
            bumpLobbyVersion_();
        }
        return JSONResponse_({ success: true, changed: changed, skipped: skipped });
    });
}

/**
 * [2026-11-27] M6 보드 복제 핸들러 (관리자 전용, cloneBoard).
 * 글 상한 100개·첨부 상한 30개, 첨부 Drive makeCopy는 잠금 밖(실패 시 복사 파일 휴지통 롤백),
 * 시트 쓰기 및 에포크·캐시·버전 무효화는 단일 잠금 안에서 수행.
 */
function handleCloneBoard_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const sourceBoardId = String((data && data.boardId) || "").trim();
    const newName = String((data && data.newName) || "").trim();
    const copyPostsRaw = data && data.copyPosts !== undefined ? String(data.copyPosts).trim().toLowerCase() : "none";
    const copyPermissions = Boolean(data && data.copyPermissions);

    if (!sourceBoardId) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "원본 프로젝트를 찾을 수 없습니다." });
    }
    if (!newName || newName.length > 100) {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "새 프로젝트 이름을 1~100자 이내로 입력해 주세요." });
    }
    if (copyPostsRaw !== "none" && copyPostsRaw !== "teacher" && copyPostsRaw !== "all") {
        return JSONResponse_({ success: false, code: "INVALID_INPUT", message: "copyPosts는 none, teacher, all 중 하나여야 합니다." });
    }

    // 1단계(잠금 밖): 원본 보드·복사 대상 글 수·첨부 파일 수 사전 점검
    const allBoardsPre = getSheetDataAsObjects_(getSheet_("Boards"));
    let sourceBoardPre = null;
    for (let i = 0; i < allBoardsPre.length; i++) {
        if (isRowActive_(allBoardsPre[i].Status) && String(allBoardsPre[i].Board_ID || "").trim() === sourceBoardId) {
            sourceBoardPre = allBoardsPre[i];
            break;
        }
    }
    if (!sourceBoardPre) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "원본 프로젝트를 찾을 수 없습니다." });
    }

    const candidatePosts = [];
    const candidatePostIdSet = {};
    const candidateFileIdByPostId = {};
    let fileCopyCandidates = 0;
    if (copyPostsRaw !== "none") {
        const allPostsPre = getSheetDataAsObjects_(contentSheet_("Posts", sourceBoardId));
        for (let i = 0; i < allPostsPre.length; i++) {
            const p = allPostsPre[i];
            if (!isRowActive_(p.Status)) continue;
            if (String(p.Board_ID || "").trim() !== sourceBoardId) continue;
            // 승인 대기 글은 all에서도 제외
            if (normalizePostApproval_(p.Approval) === "Pending") continue;
            if (copyPostsRaw === "teacher" && normalizeAuthorIdForCompare_(p.Author_ID) !== "teacher_admin") continue;
            candidatePosts.push(p);
            const pid = String(p.Post_ID || "").trim();
            const fid = normalizeSheetText_(p.File_ID);
            if (pid) {
                candidatePostIdSet[pid] = true;
                candidateFileIdByPostId[pid] = fid;
            }
            if (fid !== "") {
                fileCopyCandidates++;
            }
        }
    }

    if (candidatePosts.length > CLONE_BOARD_MAX_POSTS) {
        return JSONResponse_({
            success: false,
            code: "INVALID_INPUT",
            message: "복사할 게시글이 " + CLONE_BOARD_MAX_POSTS + "개를 초과하여 복제할 수 없습니다."
        });
    }
    if (fileCopyCandidates > CLONE_BOARD_MAX_FILES) {
        return JSONResponse_({
            success: false,
            code: "INVALID_INPUT",
            message: "복사할 첨부 파일이 " + CLONE_BOARD_MAX_FILES + "개를 초과하여 복제할 수 없습니다."
        });
    }

    // 2단계(잠금 밖): 첨부 파일 Drive makeCopy (실패 시 이미 복사한 파일 전부 휴지통 롤백)
    const copiedFileIds = [];
    const copiedFileMap = {};
    const rollbackCopiedFiles = function () {
        for (let i = 0; i < copiedFileIds.length; i++) {
            trashDriveFileSafe_(copiedFileIds[i]);
        }
    };

    if (fileCopyCandidates > 0) {
        try {
            const mainFolder = getMainFolder_();
            const safeFolderName = newName.replace(/[\\/:*?"<>|]/g, "_") || "미분류_프로젝트";
            const targetFolder = getBoardUploadFolder_(mainFolder, safeFolderName);

            for (let i = 0; i < candidatePosts.length; i++) {
                const p = candidatePosts[i];
                const oldFileId = normalizeSheetText_(p.File_ID);
                if (!oldFileId) continue;
                const oldPostId = String(p.Post_ID || "").trim();
                const origFile = DriveApp.getFileById(oldFileId);
                const copyName = typeof origFile.getName === "function" ? origFile.getName() : ("copy_" + oldFileId);
                const copiedFile = origFile.makeCopy(copyName, targetFolder);
                // makeCopy 직후 즉시 copiedFileIds에 등록해 setSharing 등 후속 단계 예외 시에도 반드시 롤백되게 한다.
                const newFid = copiedFile.getId();
                copiedFileIds.push(newFid);
                copiedFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
                copiedFileMap[oldPostId] = {
                    origFileId: oldFileId,
                    fileId: newFid,
                    fileMimeType: normalizeSheetText_(p.File_MimeType) ||
                        (typeof copiedFile.getMimeType === "function" ? copiedFile.getMimeType() : "")
                };
            }
        } catch (copyErr) {
            console.error("보드 복제 중 첨부 파일 복사 실패: ", copyErr);
            rollbackCopiedFiles();
            return JSONResponse_({
                success: false,
                code: "COPY_FAILED",
                message: "첨부 파일을 복사하지 못해 프로젝트 복제를 취소했습니다."
            });
        }
    }

    // 3단계(단일 잠금 안): 시트 쓰기 + 에포크·캐시·버전 무효화
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(WRITE_LOCK_WAIT_MS)) {
        rollbackCopiedFiles();
        return JSONResponse_({ success: false, code: "LOCK_BUSY", message: "서버가 혼잡합니다. 잠시 후 다시 시도해 주세요." });
    }

    const newBoardId = "board_" + Utilities.getUuid();
    let clonedPassword = "";
    let copiedTopicsCount = 0;
    let copiedPostsCount = 0;
    let copiedFilesCount = 0;
    let copiedPermsCount = 0;
    let lockErrorResponse = null;
    const appendedRanges = [];
    let pendingWrite = null;
    let rollbackFailed = false;
    let committed = false;

    try {
        const bSheet = getSheet_("Boards");
        const bRowIdx = findActiveRowIndex_(bSheet, "Board_ID", sourceBoardId);
        if (bRowIdx === -1) {
            lockErrorResponse = JSONResponse_({ success: false, code: "NOT_FOUND", message: "원본 프로젝트를 찾을 수 없습니다." });
        } else {
            // 시트에 어떤 행도 쓰기 전에 먼저 Posts 스냅샷 일관성(원본 File_ID 변경 여부)을 전수 검증한다.
            // [v1.20.0] 원본 글은 원본 프로젝트 탭에서 읽고, 새 글은 새 프로젝트 탭에 쓴다(지금은 같은 공용 탭).
            const pSrcSheet = copyPostsRaw !== "none" ? contentSheet_("Posts", sourceBoardId) : null;
            const pSheet = copyPostsRaw !== "none" ? contentSheet_("Posts", newBoardId) : null;
            let pHeaders = null;
            const pRowsToAppend = [];
            const usedCopiedFileSet = {};
            let fileSnapshotMismatch = false;
            const nowIso = new Date().toISOString();

            if (copyPostsRaw !== "none" && pSheet) {
                ensureSoftDeleteColumns_(pSheet);
                ensureColumns_(pSheet, POST_M4_COLUMNS);
                pHeaders = ensureColumns_(pSheet, POST_M5_COLUMNS);
                const pObjs = getSheetDataAsObjects_(pSrcSheet || pSheet);

                for (let i = 0; i < pObjs.length; i++) {
                    const p = pObjs[i];
                    if (!isRowActive_(p.Status)) continue;
                    if (String(p.Board_ID || "").trim() !== sourceBoardId) continue;
                    if (normalizePostApproval_(p.Approval) === "Pending") continue;
                    const oldPid = String(p.Post_ID || "").trim();
                    if (!candidatePostIdSet[oldPid]) continue;
                    if (copyPostsRaw === "teacher" && normalizeAuthorIdForCompare_(p.Author_ID) !== "teacher_admin") continue;

                    const currentFileId = normalizeSheetText_(p.File_ID);
                    const snapshotFileId = candidateFileIdByPostId[oldPid] || "";
                    if (currentFileId !== snapshotFileId) {
                        fileSnapshotMismatch = true;
                        break;
                    }

                    let clonedFileId = "";
                    let clonedFileMime = "";
                    if (currentFileId) {
                        if (!copiedFileMap[oldPid] || copiedFileMap[oldPid].origFileId !== currentFileId) {
                            fileSnapshotMismatch = true;
                            break;
                        }
                        clonedFileId = copiedFileMap[oldPid].fileId;
                        clonedFileMime = copiedFileMap[oldPid].fileMimeType;
                        usedCopiedFileSet[clonedFileId] = true;
                        copiedFilesCount++;
                    }

                    const topicText = normalizeSheetText_(p.Topic);
                    const nameText = normalizeSheetText_(p.Name);
                    const contentText = normalizeSheetText_(p.Content);
                    const authorNameText = normalizeSheetText_(p.Author_Name);
                    const isPinned = normalizeSheetText_(p.Is_Pinned).toUpperCase() === "TRUE";
                    const pinnedAtText = isPinned ? normalizeSheetText_(p.Pinned_At) : "";
                    const cardColorText = normalizeSheetText_(p.Card_Color).toLowerCase();
                    const linkUrlText = normalizeSheetText_(p.Link_URL);
                    const linkTitleText = normalizeSheetText_(p.Link_Title);
                    const linkDescText = normalizeSheetText_(p.Link_Description);
                    const linkImgText = normalizeSheetText_(p.Link_Image);
                    const linkSiteText = normalizeSheetText_(p.Link_Site);
                    const linkKindText = normalizeSheetText_(p.Link_Kind);

                    const rowObj = {
                        "Board_ID": newBoardId,
                        "Post_ID": Utilities.getUuid(),
                        "Topic": topicText ? ("'" + topicText) : "",
                        "Name": nameText ? ("'" + nameText) : "",
                        "Content": contentText ? ("'" + contentText) : "",
                        "File_ID": clonedFileId,
                        "File_MimeType": clonedFileMime,
                        "Timestamp": p.Timestamp || nowIso,
                        "Author_ID": normalizeSheetText_(p.Author_ID) || "system",
                        "Author_Name": authorNameText ? ("'" + authorNameText) : "",
                        "Sort_Order": p.Sort_Order !== undefined ? p.Sort_Order : "",
                        "Status": "Active",
                        "Deleted_At": "",
                        "Deleted_By": "",
                        "Delete_Op_ID": "",
                        "Deleted_Root": "",
                        "Is_Pinned": isPinned ? "TRUE" : "FALSE",
                        "Pinned_At": pinnedAtText ? ("'" + pinnedAtText) : "",
                        "Card_Color": cardColorText ? ("'" + cardColorText) : "",
                        "Approval": "Approved",
                        "Link_URL": linkUrlText ? ("'" + linkUrlText) : "",
                        "Link_Title": linkTitleText ? ("'" + linkTitleText) : "",
                        "Link_Description": linkDescText ? ("'" + linkDescText) : "",
                        "Link_Image": linkImgText ? ("'" + linkImgText) : "",
                        "Link_Site": linkSiteText ? ("'" + linkSiteText) : "",
                        "Link_Kind": linkKindText,
                        "Replaced_File_IDs": ""
                    };
                    pRowsToAppend.push(pHeaders.map(function (h) {
                        return rowObj[h] !== undefined ? rowObj[h] : "";
                    }));
                }
            }

            if (fileSnapshotMismatch) {
                lockErrorResponse = JSONResponse_({
                    success: false,
                    code: "CONFLICT",
                    message: "복제 도중 원본 게시글의 첨부 파일이 변경되었습니다. 다시 시도해 주세요."
                });
            } else {
                // 쓰기 전에 4개 시트의 행 데이터를 모두 준비한다.
                ensureSoftDeleteColumns_(bSheet);
                const bHeaders = ensureColumns_(bSheet, BOARD_POLICY_COLUMNS.concat(BOARD_THEME_COLUMNS).concat(BOARD_JOIN_COLUMNS));
                const bRowVals = bSheet.getRange(bRowIdx, 1, 1, bHeaders.length).getValues()[0];
                const srcBoard = {};
                for (let c = 0; c < bHeaders.length; c++) srcBoard[bHeaders[c]] = bRowVals[c];

                clonedPassword = normalizeSheetText_(srcBoard.Board_Password);
                const srcIsVisible = String(srcBoard.Is_Visible || "").trim().toUpperCase() === "FALSE" ? "FALSE" : "TRUE";
                const srcPolicy = extractBoardPolicy_(srcBoard);
                const srcTheme = normalizeBoardTheme_(srcBoard.Board_Theme);
                // [v1.9.0 UX-10] 처음 보기 설정도 복사한다. 원본 시트에 칸이 없으면(기존 사본) 칸을 새로 만들지 않고 비워 둔다(= 칸반·등록순).
                const srcDefaultView = normalizeSheetText_(srcBoard.Default_View) ? normalizeBoardDefaultView_(srcBoard.Default_View) : "";
                const srcDefaultSort = normalizeSheetText_(srcBoard.Default_Sort) ? normalizeBoardDefaultSort_(srcBoard.Default_Sort) : "";
                const srcCardComments = normalizeSheetText_(srcBoard.Default_Card_Comments) ? normalizeBoardDefaultCardComments_(srcBoard.Default_Card_Comments) : "";
                const srcMasonryLayout = normalizeBoardMasonryLayout_(srcBoard.Masonry_Layout);

                const newBoardObj = {
                    "Board_ID": newBoardId,
                    "Board_Name": "'" + newName,
                    "Board_Password": clonedPassword !== "" ? ("'" + clonedPassword) : "",
                    "Created_At": nowIso,
                    "Last_Accessed": "",
                    "Is_Visible": srcIsVisible,
                    "Link_Only": isBoardLinkOnly_(srcBoard) ? "TRUE" : "",
                    "Student_Permission": copyPermissions ? normalizePermissionLevel_(srcBoard.Student_Permission, "") : "",
                    "Status": "Active",
                    "Deleted_At": "",
                    "Deleted_By": "",
                    "Delete_Op_ID": "",
                    "Deleted_Root": "",
                    "Is_Frozen": "FALSE", // [v1.22.1] 마감한 활동을 복제해도 새 프로젝트는 열린 채로 시작한다.
                    "Allow_Comments": srcPolicy.allowComments ? "TRUE" : "FALSE",
                    "Allow_Reactions": srcPolicy.allowReactions ? "TRUE" : "FALSE",
                    "Require_Approval": srcPolicy.requireApproval ? "TRUE" : "FALSE",
                    "Board_Theme": srcTheme,
                    "Default_View": srcDefaultView,
                    "Default_Sort": srcDefaultSort,
                    "Default_Card_Comments": srcCardComments,
                    "Masonry_Layout": srcMasonryLayout,
                    "Join_Key_Required": srcPolicy.requireJoinKey ? "TRUE" : "FALSE",
                    "Join_Key": srcPolicy.requireJoinKey ? ("'" + generateJoinKey_()) : ""
                };
                const newBoardRow = bHeaders.map(function (h) {
                    return newBoardObj[h] !== undefined ? newBoardObj[h] : "";
                });

                // 활성 Topics 데이터 준비 (이름·순서·Is_Hidden 유지)
                const tSheet = getSheet_("Topics");
                let tHeaders = null;
                const tRowsToAppend = [];
                if (tSheet) {
                    ensureSoftDeleteColumns_(tSheet);
                    tHeaders = ensureColumns_(tSheet, TOPIC_M4_COLUMNS);
                    const tObjs = getSheetDataAsObjects_(tSheet);
                    for (let i = 0; i < tObjs.length; i++) {
                        const t = tObjs[i];
                        if (!isRowActive_(t.Status)) continue;
                        if (String(t.Board_ID || "").trim() !== sourceBoardId) continue;
                        const tName = normalizeSheetText_(t.Topic_Name);
                        const isHid = normalizeSheetText_(t.Is_Hidden).toUpperCase() === "TRUE";
                        const rowObj = {
                            "Board_ID": newBoardId,
                            "Topic_Name": tName ? ("'" + tName) : "",
                            "Timestamp": nowIso,
                            "Status": "Active",
                            "Deleted_At": "",
                            "Deleted_By": "",
                            "Delete_Op_ID": "",
                            "Deleted_Root": "",
                            "Is_Hidden": isHid ? "TRUE" : "FALSE"
                        };
                        tRowsToAppend.push(tHeaders.map(function (h) {
                            return rowObj[h] !== undefined ? rowObj[h] : "";
                        }));
                    }
                }

                // copyPermissions: true이면 Board_Permissions 데이터 준비
                const permSheet = copyPermissions ? getSheet_("Board_Permissions") : null;
                let permHeaders = null;
                const permRowsToAppend = [];
                if (copyPermissions && permSheet && permSheet.getLastRow() > 0) {
                    permHeaders = permSheet.getRange(1, 1, 1, permSheet.getLastColumn()).getValues()[0];
                    const permObjs = getSheetDataAsObjects_(permSheet);
                    for (let i = 0; i < permObjs.length; i++) {
                        const pm = permObjs[i];
                        if (String(pm.Board_ID || "").trim() !== sourceBoardId) continue;
                        const uid = String(pm.User_ID || "").trim();
                        if (!uid || !normalizePermissionLevel_(pm.Permission_Level, "")) continue;
                        const rowObj = {
                            "Permission_ID": "perm_" + Utilities.getUuid(),
                            "Board_ID": newBoardId,
                            "User_ID": uid,
                            "Permission_Level": normalizePermissionLevel_(pm.Permission_Level, "Editor")
                        };
                        permRowsToAppend.push(permHeaders.map(function (h) {
                            return rowObj[h] !== undefined ? rowObj[h] : "";
                        }));
                    }
                }

                // 쓰기 순서: Topics -> Posts -> Board_Permissions -> Boards(마지막)
                // 부분 실패 시 미완성 보드가 화면에 노출되지 않도록 Boards를 가장 마지막에 기록한다.
                if (tSheet && tRowsToAppend.length > 0) {
                    const tPreLast = tSheet.getLastRow();
                    const tStart = tPreLast + 1;
                    pendingWrite = { name: "Topics", sheet: tSheet, preLastRow: tPreLast };
                    tSheet.getRange(tStart, 1, tRowsToAppend.length, tHeaders.length).setValues(tRowsToAppend);
                    appendedRanges.push({ name: "Topics", sheet: tSheet, startRow: tStart, numRows: tRowsToAppend.length });
                    pendingWrite = null;
                    copiedTopicsCount = tRowsToAppend.length;
                }

                if (pSheet && pRowsToAppend.length > 0) {
                    const pPreLast = pSheet.getLastRow();
                    const pStart = pPreLast + 1;
                    pendingWrite = { name: "Posts", sheet: pSheet, preLastRow: pPreLast };
                    pSheet.getRange(pStart, 1, pRowsToAppend.length, pHeaders.length).setValues(pRowsToAppend);
                    appendedRanges.push({ name: "Posts", sheet: pSheet, startRow: pStart, numRows: pRowsToAppend.length });
                    pendingWrite = null;
                    copiedPostsCount = pRowsToAppend.length;
                }

                if (permSheet && permRowsToAppend.length > 0) {
                    const pmPreLast = permSheet.getLastRow();
                    const pmStart = pmPreLast + 1;
                    pendingWrite = { name: "Board_Permissions", sheet: permSheet, preLastRow: pmPreLast };
                    permSheet.getRange(pmStart, 1, permRowsToAppend.length, permHeaders.length).setValues(permRowsToAppend);
                    appendedRanges.push({ name: "Board_Permissions", sheet: permSheet, startRow: pmStart, numRows: permRowsToAppend.length });
                    pendingWrite = null;
                    copiedPermsCount = permRowsToAppend.length;
                }

                {
                    const bPreLast = bSheet.getLastRow();
                    const bStart = bPreLast + 1;
                    pendingWrite = { name: "Boards", sheet: bSheet, preLastRow: bPreLast };
                    bSheet.getRange(bStart, 1, 1, bHeaders.length).setValues([newBoardRow]);
                    appendedRanges.push({ name: "Boards", sheet: bSheet, startRow: bStart, numRows: 1 });
                    pendingWrite = null;
                }

                SpreadsheetApp.flush();
                committed = true;

                // 커밋 직후: 사용한 복사 파일을 롤백 목록에서 제외한다.
                for (let k = copiedFileIds.length - 1; k >= 0; k--) {
                    if (usedCopiedFileSet[copiedFileIds[k]]) {
                        copiedFileIds.splice(k, 1);
                    }
                }

                // 커밋 뒤 캐시·버전 무효화는 최선 노력(실패 시 console.error만 기록, 응답은 성공 유지)
                const postCommitCacheSteps = [
                    function () { invalidateBoardsMetaCache_(); },
                    function () { invalidateTopicsMetaCache_(); },
                    function () { invalidatePostsMetaCache_(); }
                ];
                if (copyPermissions) {
                    postCommitCacheSteps.push(function () { invalidateBoardPermissionsCache_(); });
                }
                postCommitCacheSteps.push(
                    function () { clearCache_(); },
                    function () { bumpLobbyVersion_(); },
                    function () { bumpBoardVersion_(newBoardId); }
                );
                runBestEffortCacheSteps_("cloneBoard 커밋 후 캐시·버전 무효화", postCommitCacheSteps);
            }
        }
    } catch (err) {
        if (!committed) {
            console.error("보드 복제 시트 쓰기 실패: ", err);
            if (pendingWrite && pendingWrite.sheet) {
                try {
                    const curLast = pendingWrite.sheet.getLastRow();
                    if (curLast > pendingWrite.preLastRow) {
                        appendedRanges.push({
                            name: pendingWrite.name,
                            sheet: pendingWrite.sheet,
                            startRow: pendingWrite.preLastRow + 1,
                            numRows: curLast - pendingWrite.preLastRow
                        });
                    }
                } catch (inspectErr) {
                    console.error("보드 복제 부분 쓰기 상태 확인 실패 (" + pendingWrite.name + "): ", inspectErr);
                    rollbackFailed = true;
                }
                pendingWrite = null;
            }
            // 예외 시 같은 잠금 안에서 추가한 시트 행을 아래에서 위로(역순) 삭제해 원상복구한다.
            for (let r = appendedRanges.length - 1; r >= 0; r--) {
                const entry = appendedRanges[r];
                try {
                    const lastRow = entry.sheet.getLastRow();
                    if (lastRow >= entry.startRow) {
                        const delCount = Math.min(entry.numRows, lastRow - entry.startRow + 1);
                        if (delCount > 0) {
                            entry.sheet.deleteRows(entry.startRow, delCount);
                        }
                    }
                } catch (rbErr) {
                    console.error("보드 복제 시트 롤백 실패 (" + entry.name + ", " + entry.startRow + "행 " + entry.numRows + "개): ", rbErr);
                    rollbackFailed = true;
                }
            }
            try {
                SpreadsheetApp.flush();
            } catch (flushErr) {
                console.error("보드 복제 롤백 flush 실패: ", flushErr);
                rollbackFailed = true;
            }
            // 롤백 후 캐시·버전 무효화도 같은 잠금 안에서 최선 노력으로 감싸 롤백·Drive 정리·실패 응답이 반드시 실행되게 한다.
            const rollbackCacheSteps = [
                function () { invalidateBoardsMetaCache_(); },
                function () { invalidateTopicsMetaCache_(); },
                function () { invalidatePostsMetaCache_(); }
            ];
            if (copyPermissions) {
                rollbackCacheSteps.push(function () { invalidateBoardPermissionsCache_(); });
            }
            rollbackCacheSteps.push(
                function () { clearCache_(); },
                function () { bumpLobbyVersion_(); },
                function () { bumpBoardVersion_(newBoardId); }
            );
            runBestEffortCacheSteps_("cloneBoard 롤백 후 캐시·버전 무효화", rollbackCacheSteps);

            const failResp = {
                success: false,
                code: "CLONE_FAILED",
                message: rollbackFailed
                    ? "프로젝트 복제 저장 중 오류가 발생했으며 일부 시트 정리에 실패했습니다. 시트를 확인해 주세요."
                    : "프로젝트 복제 저장 중 오류가 발생하여 변경 사항을 되돌렸습니다. 다시 시도해 주세요."
            };
            if (rollbackFailed) {
                failResp.partialCleanup = false;
            }
            lockErrorResponse = JSONResponse_(failResp);
        } else {
            console.error("보드 복제 커밋 후 부가 작업 실패 (응답 성공 유지): ", err);
        }
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }

    if (lockErrorResponse) {
        rollbackCopiedFiles();
        return lockErrorResponse;
    }

    // 미사용 잔여 복사 파일 정리(있는 경우) 및 새 보드 암호 세대 독립 초기화 (잠금 밖)
    rollbackCopiedFiles();
    if (clonedPassword !== "") {
        syncSecretGeneration_("BOARD_" + newBoardId, clonedPassword);
        invalidateBoardGenCache_(newBoardId);
    }

    return JSONResponse_({
        success: true,
        boardId: newBoardId,
        copied: {
            topics: copiedTopicsCount,
            posts: copiedPostsCount,
            files: copiedFilesCount,
            permissions: copiedPermsCount
        }
    });
}

/**
 * [2026-11-27] M6 내보내기(PDF/CSV) 시도 제한 (1분당 10회, RL_EXPORT).
 */
function consumeExportRateLimit_() {
    const cache = CacheService.getScriptCache();
    const now = Date.now();
    let entry = null;
    const raw = cache.get(EXPORT_RL_KEY);
    if (raw) {
        try { entry = JSON.parse(raw); } catch (e) { entry = null; }
    }
    if (entry && entry.resetAt && now >= entry.resetAt) {
        entry = null;
    }
    if (entry && (Number(entry.count) || 0) >= EXPORT_RL_MAX) {
        const remaining = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
        return { allowed: false, retryAfterSec: remaining };
    }
    if (!entry) {
        entry = { count: 1, resetAt: now + EXPORT_RL_WINDOW_SEC * 1000 };
    } else {
        entry.count = (Number(entry.count) || 0) + 1;
    }
    const ttl = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
    try {
        cache.put(EXPORT_RL_KEY, JSON.stringify(entry), ttl);
    } catch (e) {}
    return { allowed: true, retryAfterSec: 0 };
}

/**
 * [2026-11-27] M6 교사 전용 내보내기 폴더(MoaFolio_Exports) 확보.
 * 첨부 폴더와 같은 부모 폴더에 생성하며 공유 설정은 변경하지 않는다(교사만 접근).
 */
function getOrCreateExportsFolder_(findOnly) {
    const filesFolder = getMainFolder_();
    let containerFolder = filesFolder;
    try {
        if (typeof filesFolder.getParents === "function") {
            const parents = filesFolder.getParents();
            if (parents && parents.hasNext()) {
                containerFolder = parents.next();
            }
        }
    } catch (e) {}

    const iter = containerFolder.getFoldersByName("MoaFolio_Exports");
    while (iter && iter.hasNext()) {
        const found = iter.next();
        // 휴지통에 넣은 폴더에는 새 파일을 만들지 않는다.
        if (typeof found.isTrashed !== "function" || !found.isTrashed()) return found;
    }
    return findOnly ? null : containerFolder.createFolder("MoaFolio_Exports");
}

function exportsFolderUrl_(folder) {
    return folder ? "https://drive.google.com/drive/folders/" + folder.getId() : "";
}

/**
 * [v1.23.0] 포트폴리오 창의 [폴더 열기] 주소(교사 전용). 아직 폴더가 없으면 만들지 않고 빈 값을 준다.
 */
function handleGetExportsFolderUrl_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }
    return JSONResponse_({ success: true, folderUrl: exportsFolderUrl_(getOrCreateExportsFolder_(true)) });
}

function formatExportTimestamp_(dateObj) {
    const d = dateObj || new Date();
    return d.getFullYear() +
        String(d.getMonth() + 1).padStart(2, "0") +
        String(d.getDate()).padStart(2, "0") + "-" +
        String(d.getHours()).padStart(2, "0") +
        String(d.getMinutes()).padStart(2, "0");
}

/**
 * [2026-11-27] M6 학생별 포트폴리오 PDF 내보내기 핸들러 (관리자 전용, exportStudentPortfolio).
 * DocumentApp 텍스트 API만 사용(HTML 해석 없음), 이미지 글당 1개·최대 30개·폭 450pt 이하,
 * PDF 저장 후 임시 문서는 반드시 휴지통 이동, 공유 설정 미변경.
 */
function handleExportStudentPortfolio_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const targetUserId = String((data && data.userId) || "").trim();
    const includeComments = Boolean(data && data.includeComments);
    if (!targetUserId) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "학생 정보를 찾을 수 없습니다." });
    }

    // 학생 존재 여부 확인 (활성 사용자)
    const users = getSheetDataAsObjects_(getSheet_("Users"));
    let studentObj = null;
    for (let i = 0; i < users.length; i++) {
        if (!isRowActive_(users[i].Status)) continue;
        if (normalizeSheetText_(users[i].User_ID) === targetUserId) {
            studentObj = users[i];
            break;
        }
    }
    if (!studentObj) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "학생 정보를 찾을 수 없습니다." });
    }

    // 관리자라도 1분당 10회 시도 제한
    const rl = consumeExportRateLimit_();
    if (!rl.allowed) {
        return JSONResponse_({
            success: false,
            code: "RATE_LIMITED",
            retryAfterSec: rl.retryAfterSec,
            message: "내보내기 요청이 너무 많습니다. 잠시 후 다시 시도해 주세요."
        });
    }

    const studentName = normalizeSheetText_(studentObj.User_Name) || targetUserId;
    const settings = getAppSettings_() || {};
    const appTitle = normalizeSheetText_(settings.App_Title) || "모아폴리오";

    // 활성 보드(숨김·암호 보드 포함, Deleted 제외) 수집
    const boardsList = getSheetDataAsObjects_(getSheet_("Boards"));
    const activeBoardMap = {};
    const boardOrder = [];
    for (let i = 0; i < boardsList.length; i++) {
        if (!isRowActive_(boardsList[i].Status)) continue;
        const bid = String(boardsList[i].Board_ID || "").trim();
        if (!bid) continue;
        activeBoardMap[bid] = normalizeSheetText_(boardsList[i].Board_Name) || bid;
        boardOrder.push(bid);
    }

    // 해당 학생의 활성 글 전부 수집 (숨김 주제·승인 대기 포함, Deleted 글·Deleted 보드 제외)
    const allPosts = readContentRows_("Posts");
    const postsByBoard = {};
    const postIdSet = {};
    let totalPostCount = 0;
    for (let i = 0; i < allPosts.length; i++) {
        const p = allPosts[i];
        if (!isRowActive_(p.Status)) continue;
        const bid = String(p.Board_ID || "").trim();
        if (!bid || !activeBoardMap[bid]) continue;
        if (normalizeAuthorIdForCompare_(p.Author_ID) !== targetUserId) continue;
        if (!postsByBoard[bid]) postsByBoard[bid] = [];
        postsByBoard[bid].push(p);
        const pid = String(p.Post_ID || "").trim();
        if (pid) postIdSet[pid] = true;
        totalPostCount++;
    }

    // 좋아요 수 집계
    const likeCountByPost = {};
    const allReactions = effectiveReactionRows_(readContentRows_("Reactions"));
    for (let i = 0; i < allReactions.length; i++) {
        const pid = String(allReactions[i].Post_ID || "").trim();
        if (!pid || !postIdSet[pid]) continue;
        likeCountByPost[pid] = (likeCountByPost[pid] || 0) + 1;
    }

    // 댓글 집계 (선택)
    const commentsByPost = {};
    if (includeComments && totalPostCount > 0) {
        const allComments = readContentRows_("Comments");
        for (let i = 0; i < allComments.length; i++) {
            const c = allComments[i];
            if (!isRowActive_(c.Status)) continue;
            const pid = String(c.Post_ID || "").trim();
            if (!pid || !postIdSet[pid]) continue;
            if (!commentsByPost[pid]) commentsByPost[pid] = [];
            commentsByPost[pid].push(c);
        }
    }

    // DocumentApp 문서 생성 및 PDF 변환 (잠금 밖 수행, 임시 문서는 finally에서 반드시 휴지통 이동)
    const now = new Date();
    const dateStamp = formatExportTimestamp_(now);
    const safeStudentName = studentName.replace(/[\\/:*?"<>|]/g, "_") || "학생";
    const pdfFileName = "포트폴리오_" + safeStudentName + "_" + dateStamp + ".pdf";
    const tempDocName = "_TMP_PORTFOLIO_" + safeStudentName + "_" + Utilities.getUuid().substring(0, 8);

    let tempDocId = "";
    let imageCount = 0;
    try {
        const doc = DocumentApp.create(tempDocName);
        tempDocId = doc.getId();
        const body = doc.getBody();

        // 표지
        const titlePara = body.appendParagraph(appTitle);
        if (typeof titlePara.setHeading === "function" && DocumentApp.ParagraphHeading) {
            titlePara.setHeading(DocumentApp.ParagraphHeading.TITLE);
        }
        body.appendParagraph("학생 포트폴리오: " + studentName);
        body.appendParagraph("생성 일시: " + now.toISOString());
        body.appendParagraph("총 게시물: " + totalPostCount + "건");

        for (let b = 0; b < boardOrder.length; b++) {
            const bid = boardOrder[b];
            const bPosts = postsByBoard[bid];
            if (!bPosts || bPosts.length === 0) continue;

            bPosts.sort(function (a, c) {
                const oa = Number(a.Sort_Order);
                const oc = Number(c.Sort_Order);
                if (!isNaN(oa) && !isNaN(oc) && oa !== oc) return oa - oc;
                return (new Date(a.Timestamp).getTime() || 0) - (new Date(c.Timestamp).getTime() || 0);
            });

            const boardHeading = body.appendParagraph(activeBoardMap[bid]);
            if (typeof boardHeading.setHeading === "function" && DocumentApp.ParagraphHeading) {
                boardHeading.setHeading(DocumentApp.ParagraphHeading.HEADING1);
            }

            for (let i = 0; i < bPosts.length; i++) {
                const p = bPosts[i];
                const pid = String(p.Post_ID || "").trim();
                const isPending = normalizePostApproval_(p.Approval) === "Pending";
                const topicText = normalizeSheetText_(p.Topic);
                const postTitle = normalizeSheetText_(p.Name) || "(제목 없음)";
                const postContent = normalizeSheetText_(p.Content);
                const postTime = normalizeSheetText_(p.Timestamp);
                const likes = likeCountByPost[pid] || 0;

                const headingText = (isPending ? "[승인 대기] " : "") + postTitle;
                const postHeading = body.appendParagraph(headingText);
                if (typeof postHeading.setHeading === "function" && DocumentApp.ParagraphHeading) {
                    postHeading.setHeading(DocumentApp.ParagraphHeading.HEADING2);
                }

                const metaParts = [];
                if (topicText) metaParts.push("주제: " + topicText);
                if (postTime) metaParts.push("작성 시각: " + postTime);
                metaParts.push("좋아요: " + likes);
                if (isPending) metaParts.push("상태: 승인 대기");
                body.appendParagraph(metaParts.join(" | "));

                if (postContent) {
                    body.appendParagraph(postContent);
                }

                const linkObj = buildPostLinkObjectFromRow_(p);
                if (linkObj && linkObj.url) {
                    const linkLabel = linkObj.title ? (linkObj.title + " (" + linkObj.url + ")") : linkObj.url;
                    body.appendParagraph("링크: " + linkLabel);
                }

                const fid = normalizeSheetText_(p.File_ID);
                const fMime = normalizeSheetText_(p.File_MimeType).toLowerCase();
                if (fid) {
                    const isSafeImage = fMime.indexOf("image/") === 0 && fMime.indexOf("image/svg") !== 0;
                    let insertedImage = false;
                    if (isSafeImage && imageCount < PORTFOLIO_MAX_IMAGES) {
                        try {
                            const driveFile = DriveApp.getFileById(fid);
                            const blob = driveFile.getBlob();
                            const inlineImg = body.appendImage(blob);
                            if (inlineImg && typeof inlineImg.getWidth === "function" && typeof inlineImg.setWidth === "function") {
                                const w = Number(inlineImg.getWidth()) || 0;
                                const h = Number(inlineImg.getHeight()) || 0;
                                if (w > PORTFOLIO_MAX_IMAGE_WIDTH_PT) {
                                    if (h > 0 && typeof inlineImg.setHeight === "function") {
                                        inlineImg.setHeight(Math.max(1, Math.round((h * PORTFOLIO_MAX_IMAGE_WIDTH_PT) / w)));
                                    }
                                    inlineImg.setWidth(PORTFOLIO_MAX_IMAGE_WIDTH_PT);
                                }
                            }
                            imageCount++;
                            insertedImage = true;
                        } catch (imgErr) {
                            insertedImage = false;
                        }
                    }
                    if (!insertedImage) {
                        let attachName = fid;
                        try {
                            const df = DriveApp.getFileById(fid);
                            if (df && typeof df.getName === "function") {
                                attachName = df.getName() || fid;
                            }
                        } catch (e) {}
                        body.appendParagraph("첨부: " + attachName + " (https://drive.google.com/file/d/" + fid + "/view)");
                    }
                }

                if (includeComments && commentsByPost[pid] && commentsByPost[pid].length > 0) {
                    body.appendParagraph("댓글 (" + commentsByPost[pid].length + "):");
                    const cList = commentsByPost[pid];
                    for (let k = 0; k < cList.length; k++) {
                        const cName = normalizeSheetText_(cList[k].Commenter_Name) || "익명";
                        const cText = normalizeSheetText_(cList[k].Comment_Content);
                        body.appendParagraph("- " + cName + ": " + cText);
                    }
                }
            }
        }

        doc.saveAndClose();

        const exportsFolder = getOrCreateExportsFolder_();
        const pdfBlob = DriveApp.getFileById(tempDocId).getAs(MimeType.PDF).setName(pdfFileName);
        const pdfFile = exportsFolder.createFile(pdfBlob);

        return JSONResponse_({
            success: true,
            fileId: pdfFile.getId(),
            fileName: pdfFileName,
            folderUrl: exportsFolderUrl_(exportsFolder),
            url: typeof pdfFile.getUrl === "function" ? pdfFile.getUrl() : ("https://drive.google.com/file/d/" + pdfFile.getId() + "/view"),
            postCount: totalPostCount,
            imageCount: imageCount
        });
    } finally {
        if (tempDocId) {
            trashDriveFileSafe_(tempDocId);
        }
    }
}

/**
 * [2026-11-27] M6 CSV 셀 이스케이프 (수식 주입 방지: =, +, -, @ 시작 시 앞 작은따옴표).
 */
function escapeCsvCell_(rawVal) {
    let s = rawVal === undefined || rawVal === null ? "" : String(rawVal);
    if (/^[=+\-@\t\r]/.test(s)) {
        s = "'" + s;
    }
    if (/[",\r\n]/.test(s)) {
        return "\"" + s.replace(/"/g, "\"\"") + "\"";
    }
    return s;
}

/**
 * [2026-11-27] M6 보드 CSV 내보내기 핸들러 (관리자 전용, exportBoardCsv).
 * 활성 글 행을 수식 주입 방지 CSV로 MoaFolio_Exports 폴더에 저장하고 URL을 반환한다.
 */
function handleExportBoardCsv_(data) {
    const auth = requireAdminOrForbidden_(data && data.session);
    if (!auth.ok) {
        return JSONResponse_(auth.error);
    }

    const boardId = String((data && data.boardId) || "").trim();
    const boardMeta = boardId ? findBoardMeta_(boardId) : null;
    if (!boardMeta) {
        return JSONResponse_({ success: false, code: "NOT_FOUND", message: "프로젝트를 찾을 수 없습니다." });
    }

    const rl = consumeExportRateLimit_();
    if (!rl.allowed) {
        return JSONResponse_({
            success: false,
            code: "RATE_LIMITED",
            retryAfterSec: rl.retryAfterSec,
            message: "내보내기 요청이 너무 많습니다. 잠시 후 다시 시도해 주세요."
        });
    }

    const allPosts = getSheetDataAsObjects_(contentSheet_("Posts", boardId));
    const boardPosts = [];
    const postIdSet = {};
    for (let i = 0; i < allPosts.length; i++) {
        const p = allPosts[i];
        if (!isRowActive_(p.Status)) continue;
        if (String(p.Board_ID || "").trim() !== boardId) continue;
        boardPosts.push(p);
        const pid = String(p.Post_ID || "").trim();
        if (pid) postIdSet[pid] = true;
    }

    const likeCountByPost = {};
    const allReactions = effectiveReactionRows_(getSheetDataAsObjects_(contentSheet_("Reactions", boardId)));
    for (let i = 0; i < allReactions.length; i++) {
        const pid = String(allReactions[i].Post_ID || "").trim();
        if (!pid || !postIdSet[pid]) continue;
        likeCountByPost[pid] = (likeCountByPost[pid] || 0) + 1;
    }

    const commentCountByPost = {};
    const allComments = getSheetDataAsObjects_(contentSheet_("Comments", boardId));
    for (let i = 0; i < allComments.length; i++) {
        const c = allComments[i];
        if (!isRowActive_(c.Status)) continue;
        const pid = String(c.Post_ID || "").trim();
        if (!pid || !postIdSet[pid]) continue;
        commentCountByPost[pid] = (commentCountByPost[pid] || 0) + 1;
    }

    const csvRows = [
        ["주제", "제목", "작성자", "작성시각", "본문", "링크", "좋아요수", "댓글수", "승인상태"].map(escapeCsvCell_).join(",")
    ];
    for (let i = 0; i < boardPosts.length; i++) {
        const p = boardPosts[i];
        const pid = String(p.Post_ID || "").trim();
        const cols = [
            normalizeSheetText_(p.Topic),
            normalizeSheetText_(p.Name),
            normalizeSheetText_(p.Author_Name),
            normalizeSheetText_(p.Timestamp),
            normalizeSheetText_(p.Content),
            normalizeSheetText_(p.Link_URL),
            String(likeCountByPost[pid] || 0),
            String(commentCountByPost[pid] || 0),
            normalizePostApproval_(p.Approval)
        ];
        csvRows.push(cols.map(escapeCsvCell_).join(","));
    }

    const boardName = normalizeSheetText_(boardMeta.Board_Name) || boardId;
    const safeBoardName = boardName.replace(/[\\/:*?"<>|]/g, "_") || "프로젝트";
    const fileName = "보드_" + safeBoardName + "_" + formatExportTimestamp_(new Date()) + ".csv";
    const csvContent = "\uFEFF" + csvRows.join("\r\n");

    const exportsFolder = getOrCreateExportsFolder_();
    const blob = Utilities.newBlob(csvContent, "text/csv", fileName);
    const csvFile = exportsFolder.createFile(blob);

    return JSONResponse_({
        success: true,
        fileId: csvFile.getId(),
        fileName: fileName,
        url: typeof csvFile.getUrl === "function" ? csvFile.getUrl() : ("https://drive.google.com/file/d/" + csvFile.getId() + "/view"),
        rowCount: boardPosts.length
    });
}

/**
 * 쓰던 시트를 '사본 만들기'로 복사한 것인지. Settings의 Sheet_ID(이 시트 번호를 적어 둔 값)가 지금 번호와 다르면 사본이다.
 * 글도 프로젝트도 없는 빈 시트(템플릿에서 막 만든 것)는 사본으로 치지 않는다.
 */
function isCopiedSheet_(savedSheetId, ssOpt) {
    const saved = normalizeSheetText_(savedSheetId);
    if (!saved) return false;
    const ss = ssOpt || getSpreadsheet_();
    if (saved === ss.getId()) return false;
    return ["Boards", "Posts"].some(function (name) {
        const sheet = ss.getSheetByName(name);
        return Boolean(sheet && sheet.getLastRow() > 1);
    });
}

/** Settings 탭에 값을 쓴다(없으면 줄을 더한다). 잠금은 부르는 쪽이 잡는다. */
function upsertSettingValue_(settingsSheet, key, value) {
    const values = settingsSheet.getDataRange().getValues();
    for (let i = 1; i < values.length; i++) {
        if (String(values[i][0] || "").trim().toLowerCase() === key.toLowerCase()) {
            settingsSheet.getRange(i + 1, 1).setValue(key);
            settingsSheet.getRange(i + 1, 2).setValue(value);
            return;
        }
    }
    settingsSheet.appendRow([key, value]);
}

/** 복사할 때 따라온 원래 시트의 개발용(/dev) 주소를 비운다. 그 줄이 없으면 아무것도 하지 않는다. */
function clearCopiedTestUrl_(settingsSheet) {
    const values = settingsSheet.getDataRange().getValues();
    for (let i = 1; i < values.length; i++) {
        if (normalizeSheetText_(values[i][0]).toLowerCase() === "test_deployment_url") settingsSheet.getRange(i + 1, 2).setValue("");
    }
}

/** 웹앱이 열릴 때 이 시트의 번호가 아직 적혀 있지 않으면 적어 둔다. 못 적어도 화면은 그대로 연다. */
function stampSheetIdIfBlank_() {
    try {
        if (normalizeSheetText_(getAppSettings_().Sheet_ID)) return;
        const lock = LockService.getScriptLock();
        if (!lock.tryLock(1000)) return;
        try {
            const sheet = getSpreadsheet_().getSheetByName("Settings");
            if (sheet && !normalizeSheetText_(getAppSettings_().Sheet_ID)) {
                upsertSettingValue_(sheet, "Sheet_ID", getSpreadsheet_().getId());
                SpreadsheetApp.flush();
            }
        } finally {
            try { lock.releaseLock(); } catch (e) {}
        }
    } catch (e) {
        console.warn("시트 번호를 적지 못함: ", e);
    }
}

/**
 * [MoaFolio] 메뉴(사본일 때만 보임): 복사한 시트를 어떻게 쓸지 고른다.
 * 고르지 않거나 창을 닫으면 아무것도 바꾸지 않는다.
 */
function copiedSheetMenu() {
    const ui = requireSheetUi_();
    const title = "이 시트는 복사한 시트예요";
    if (!isCopiedSheet_(getAppSettings_().Sheet_ID)) {
        ui.alert("복사한 시트 확인", "이 시트는 확인할 것이 없어요.", ui.ButtonSet.OK);
        return;
    }
    const use = ui.alert(
        title,
        "글과 설정은 복사됐지만, 사진·파일은 원래 시트와 같은 것을 함께 쓰고 있어요.\n\n" +
        "이 시트를 새 웹앱으로 쓸까요?\n\n" +
        "[예] 따라온 원래 시트의 웹앱 주소를 지워요. 그다음 2단계에서 이 시트를 새로 배포하면 돼요.\n" +
        "[아니요] 보관용으로 둬요. 아무것도 바꾸지 않아요.",
        ui.ButtonSet.YES_NO
    );
    if (use !== ui.Button.YES) return;

    const original = ui.alert(
        "원래 시트도 계속 쓰나요?",
        "[예] 이 시트에서 글을 지워도 복사하기 전에 올린 사진·파일은 그대로 둬요. 잘 모르겠으면 [예]를 누르세요.\n\n" +
        "[아니요] 이 시트에서 지우면 그 사진·파일도 함께 닫고 휴지통으로 보내요. 원래 시트에서도 보이지 않게 돼요.",
        ui.ButtonSet.YES_NO
    );
    const ownsOldFiles = original === ui.Button.NO;

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(WRITE_LOCK_WAIT_MS)) {
        ui.alert(title, "서버가 혼잡해요. 잠시 뒤 다시 실행해 주세요. 아직 바뀐 것은 없어요.", ui.ButtonSet.OK);
        return;
    }
    try {
        const ss = getSpreadsheet_();
        const sheet = ss.getSheetByName("Settings");
        upsertSettingValue_(sheet, "Web_App_URL", "");
        clearCopiedTestUrl_(sheet);
        upsertSettingValue_(sheet, "Old_Files_Owner", ownsOldFiles ? ss.getId() : "");
        upsertSettingValue_(sheet, "Sheet_ID", ss.getId());
        SpreadsheetApp.flush();
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }
    runBestEffortCacheSteps_("copiedSheetMenu 캐시 무효화", [
        function () { invalidateSettingsCache_(); },
        function () { clearCache_(); }
    ]);
    ui.alert(
        "준비됐어요",
        "이제 [MoaFolio] → [2단계: 웹앱 배포 안내 (권장)]에서 배포하고, 새 주소를 학생에게 나눠 주세요.\n\n" +
        "학생이 회원가입 방식으로 들어온다면 예전 비밀번호가 맞지 않을 수 있어요. 웹앱의 학생 관리에서 비밀번호를 초기화해 주세요.",
        ui.ButtonSet.OK
    );
}

/**
 * onOpen 토스트 분기용: Settings 시트에서 Admin_Password와 Web_App_URL 존재 여부를 읽기 전용으로 확인한다.
 */
function readOnOpenSetupStatus_(ss) {
    const status = { hasAdminPassword: false, hasWebAppUrl: false, isCopy: false };
    if (!ss) return status;
    try {
        const settingsSheet = ss.getSheetByName("Settings");
        if (!settingsSheet || settingsSheet.getLastRow() <= 1) return status;
        const values = settingsSheet.getDataRange().getValues();
        for (let i = 1; i < values.length; i++) {
            const key = String(values[i][0] || "").trim().toLowerCase();
            const val = normalizeSheetText_(values[i][1]);
            if (key === "admin_password" && val) {
                status.hasAdminPassword = true;
            } else if (key === "web_app_url" && val) {
                status.hasWebAppUrl = true;
            } else if (key === "sheet_id" && val) {
                status.isCopy = isCopiedSheet_(val, ss);
            }
        }
    } catch (e) {
        console.warn("onOpen 설정 상태 조회 생략: ", e);
    }
    return status;
}

/**
 * 스프레드시트가 열릴 때 실행되는 트리거 함수.
 * 초보자 안내형 흐름에 맞춰 [MoaFolio] 메뉴를 구성하고 현재 설정 단계별 토스트를 표시한다.
 */
function onOpen() {
    try {
        const ui = SpreadsheetApp.getUi();
        const ss = SpreadsheetApp.getActiveSpreadsheet();
        const setupStatus = readOnOpenSetupStatus_(ss);
        const menu = ui.createMenu("MoaFolio");
        if (setupStatus.isCopy) {
            menu.addItem("먼저 확인: 이 시트는 복사한 시트예요", "copiedSheetMenu").addSeparator();
        }
        menu
          .addItem("1단계: 관리자 비밀번호 정하기", "resetAdminPasswordMenu")
          .addItem("2단계: 웹앱 배포 안내 (권장)", "openGuidedDeployDialog")
          .addItem("웹앱 주소 보기·공유", "showWebAppUrlMenu")
          .addItem("화면 데이터 새로 고침 (시트를 직접 고친 뒤)", "refreshAppDataMenu")
          .addSeparator()
          .addItem("휴지통 자동 정리 켜기", "enableTrashAutoCleanupMenu")
          .addItem("휴지통 자동 정리 끄기", "disableTrashAutoCleanupMenu")
          .addItem("첨부파일 공유 상태 점검(읽기 전용)", "auditDriveSharingMenu")
          .addItem("밀린 첨부파일 공유 정리", "processDriveSharePendingMenu")
          .addSeparator()
          // "옛 시트 미리 점검"(precheckOldSheetMenu)은 옮기기 기능이 완성될 때 함께 보인다.
          .addItem("새 버전 확인", "checkForUpdateMenu")
          .addToUi();

        if (setupStatus.isCopy) {
            ss.toast(
                "원래 시트의 웹앱 주소가 따라와 있어요. 상단 [MoaFolio] 메뉴 맨 위의 '먼저 확인'을 눌러 주세요.",
                "복사한 시트예요",
                20
            );
        } else if (!setupStatus.hasAdminPassword) {
            ss.toast(
                "상단 [MoaFolio] 메뉴에서 1단계부터 진행해 주세요. (1단계: 관리자 비밀번호 정하기 -> 2단계: 웹앱 배포 안내)",
                "MoaFolio 초기 설정",
                12
            );
        } else if (!setupStatus.hasWebAppUrl) {
            ss.toast(
                "관리자 비밀번호가 준비되었습니다. 상단 [MoaFolio] 메뉴에서 2단계 배포 안내를 실행하세요.",
                "MoaFolio 배포 안내",
                12
            );
        } else {
            ss.toast(
                "MoaFolio가 준비되었습니다. 상단 [MoaFolio] 메뉴에서 웹앱 주소를 확인하거나 관리할 수 있습니다.",
                "MoaFolio",
                5
            );
        }
    } catch (e) {
        console.warn("onOpen 트리거 실행 오류: ", e);
    }
}

/**
 * [MoaFolio] 메뉴: 관리자 비밀번호 재설정.
 * 셀에 새 값을 쓴 직후 syncSecretGeneration과 설정 캐시 삭제를 직접 호출한다.
 */
function resetAdminPasswordMenu() {
    const ui = requireSheetUi_();
    const res = ui.prompt(
        "관리자 비밀번호 재설정",
        "새 관리자 비밀번호를 입력해 주세요. 변경 즉시 기존 관리자 로그인은 모두 해제됩니다.",
        ui.ButtonSet.OK_CANCEL
    );
    if (res.getSelectedButton() !== ui.Button.OK) return;

    const newPw = String(res.getResponseText() || "").trim();
    if (!newPw) {
        ui.alert("오류", "비밀번호는 비워 둘 수 없습니다.", ui.ButtonSet.OK);
        return;
    }

    const ss = getSpreadsheet_();
    let settingsSheet = ss.getSheetByName("Settings");
    if (!settingsSheet) {
        checkAndInitSchema_();
        settingsSheet = ss.getSheetByName("Settings");
    }

    const values = settingsSheet.getDataRange().getValues();
    let targetRow = -1;
    for (let i = 1; i < values.length; i++) {
        if (String(values[i][0]).trim().toLowerCase() === "admin_password") {
            targetRow = i + 1;
            break;
        }
    }

    if (targetRow !== -1) {
        settingsSheet.getRange(targetRow, 1).setValue("Admin_Password");
        settingsSheet.getRange(targetRow, 2).setValue("'" + newPw);
    } else {
        settingsSheet.appendRow(["Admin_Password", "'" + newPw]);
    }

    SpreadsheetApp.flush();
    syncSecretGeneration_("ADMIN", newPw);
    invalidateSettingsCache_();
    clearCache_();
    bumpLobbyVersion_();

    ui.alert("완료", "관리자 비밀번호가 변경되었습니다. 기존 관리자 세션은 모두 로그아웃됩니다.", ui.ButtonSet.OK);
}

/**
 * 스프레드시트가 수정될 때 호출되는 트리거 함수
 * Settings 시트나 주요 데이터 시트가 변경되면 캐시를 즉시 제거하여 실시간 반영합니다.
 */
function onEdit(e) {
    if (!e || !e.range) return;
    try {
        const sheetName = e.range.getSheet().getName();
        if (sheetName === "Settings") {
            clearCache_();
            invalidateSettingsCache_();
            bumpLobbyVersion_();
            const settings = getAppSettings_();
            syncSecretGeneration_("ADMIN", normalizeSheetText_(settings.Admin_Password));
            syncSecretGeneration_("VIEW", normalizeSheetText_(settings.View_Password));
        } else if (sheetName === "Boards") {
            clearCache_();
            invalidateBoardsMetaCache_();
            invalidateSettingsCache_();
            bumpLobbyVersion_();
            const bSheet = e.range.getSheet();
            const bValues = bSheet.getDataRange().getValues();
            if (bValues.length > 1) {
                const headers = bValues[0];
                const idIdx = headers.indexOf("Board_ID");
                const pwIdx = headers.indexOf("Board_Password");
                const joinKeyIdx = headers.indexOf("Join_Key");
                if (idIdx !== -1) {
                    const startRow = typeof e.range.getRow === "function" ? e.range.getRow() : 2;
                    const numRows = typeof e.range.getNumRows === "function" ? e.range.getNumRows() : (bValues.length - 1);
                    const firstIdx = Math.max(1, startRow - 1);
                    const lastIdx = Math.min(bValues.length - 1, firstIdx + numRows - 1);
                    for (let r = firstIdx; r <= lastIdx; r++) {
                        const bid = String(bValues[r][idIdx] || "").trim();
                        if (!bid) continue;
                        bumpBoardVersion_(bid);
                        if (pwIdx !== -1) {
                            syncSecretGeneration_("BOARD_" + bid, normalizeSheetText_(bValues[r][pwIdx]));
                            invalidateBoardGenCache_(bid);
                        }
                        if (joinKeyIdx !== -1) {
                            syncSecretGeneration_("JOIN_" + bid, normalizeSheetText_(bValues[r][joinKeyIdx]));
                            invalidateJoinGenCache_(bid);
                        }
                    }
                }
            }
        } else if (sheetName === "Users") {
            invalidateUsersCache_();
        } else if (sheetName === "Board_Permissions" || sheetName === "Topics" || contentKindOfSheetName_(sheetName)) {
            // [v1.20.0] 글·댓글·하트 탭은 이름 규칙(contentKindOfSheetName_)으로 알아본다.
            if (sheetName === "Board_Permissions") {
                invalidateBoardPermissionsCache_();
            } else if (sheetName === "Topics") {
                invalidateTopicsMetaCache_();
            } else if (contentKindOfSheetName_(sheetName) === "Posts") {
                invalidatePostsMetaCache_();
            }
            clearCache_();
            const dSheet = e.range.getSheet();
            const dValues = dSheet.getDataRange().getValues();
            if (dValues.length > 1) {
                const dHeaders = dValues[0] || [];
                const dBoardIdx = dHeaders.indexOf("Board_ID");
                if (dBoardIdx !== -1) {
                    const startRow = typeof e.range.getRow === "function" ? e.range.getRow() : 2;
                    const numRows = typeof e.range.getNumRows === "function" ? e.range.getNumRows() : (dValues.length - 1);
                    const firstIdx = Math.max(1, startRow - 1);
                    const lastIdx = Math.min(dValues.length - 1, firstIdx + numRows - 1);
                    for (let r = firstIdx; r <= lastIdx; r++) {
                        const bid = String(dValues[r][dBoardIdx] || "").trim();
                        if (bid) bumpBoardVersion_(bid);
                    }
                }
            }
        }
    } catch (err) {
        console.error("onEdit 트리거 실행 오류: ", err);
    }
}

/**
 * [MoaFolio] 메뉴에서 호출: 안내형 웹앱 배포 대화상자를 연다.
 */
function openGuidedDeployDialog() {
    const ctx = requireSheetOwnerContext_();
    let scriptId = "";
    try {
        scriptId = String(ScriptApp.getScriptId() || "").trim();
    } catch (e) {
        scriptId = "";
    }

    let existingUrl = "";
    try {
        const ss = getSpreadsheet_();
        const settingsSheet = ss ? ss.getSheetByName("Settings") : null;
        if (settingsSheet && settingsSheet.getLastRow() > 1) {
            const values = settingsSheet.getDataRange().getValues();
            for (let i = 1; i < values.length; i++) {
                if (String(values[i][0] || "").trim().toLowerCase() === "web_app_url") {
                    existingUrl = normalizeSheetText_(values[i][1]);
                    break;
                }
            }
        }
        if (isCopiedSheet_(getAppSettings_().Sheet_ID)) existingUrl = "";
    } catch (e) {
        existingUrl = "";
    }

    const htmlContent = buildGuidedDeployHtml_(scriptId, existingUrl);
    const htmlOutput = HtmlService.createHtmlOutput(htmlContent)
        .setWidth(620)
        .setHeight(600)
        .setTitle("MoaFolio 웹앱 배포 안내");

    ctx.ui.showModalDialog(htmlOutput, "2단계: 웹앱 배포 안내");
}

/**
 * 안내형 배포 대화상자 '저장' 버튼용 서버 함수.
 * 소유자 시트 UI 문맥과 URL 형식을 검증한 뒤, LockService 안에서 Settings.Web_App_URL에 저장하고
 * Settings 캐시·에포크·로비 버전을 최선 노력으로 무효화한다.
 */
function saveGuidedDeployUrl(rawUrl) {
    requireSheetOwnerContext_();
    const cleanUrl = String(rawUrl || "").trim();
    if (!isValidGuidedWebAppUrl_(cleanUrl)) {
        return {
            success: false,
            code: "INVALID_URL",
            message: "올바른 웹앱 주소 형식이 아닙니다. https://script.google.com/macros/s/.../exec 또는 https://script.google.com/a/macros/<도메인>/s/.../exec 형식의 주소를 입력해 주세요."
        };
    }

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(WRITE_LOCK_WAIT_MS)) {
        return {
            success: false,
            code: "LOCK_BUSY",
            message: "서버가 혼잡합니다. 잠시 후 다시 시도해 주세요."
        };
    }

    try {
        const ss = getSpreadsheet_();
        let settingsSheet = ss.getSheetByName("Settings");
        if (!settingsSheet) {
            checkAndInitSchema_();
            settingsSheet = ss.getSheetByName("Settings");
        }

        if (isCopiedSheet_(getAppSettings_().Sheet_ID, ss)) clearCopiedTestUrl_(settingsSheet);
        upsertSettingValue_(settingsSheet, "Web_App_URL", cleanUrl);
        upsertSettingValue_(settingsSheet, "Sheet_ID", ss.getId());

        SpreadsheetApp.flush();

        runBestEffortCacheSteps_("saveGuidedDeployUrl 캐시·에포크 무효화", [
            function () { invalidateSettingsCache_(); },
            function () { clearCache_(); },
            function () { bumpLobbyVersion_(); }
        ]);

        return {
            success: true,
            url: cleanUrl
        };
    } finally {
        try { lock.releaseLock(); } catch (e) {}
    }
}

/**
 * 안내형 웹앱 배포 모달 HTML을 생성한다.
 * 외부 이미지/CDN/인라인 onclick/4바이트 이모지 없이 인라인 SVG와 CSS로 구성하며,
 * 동적 값은 모두 escapeHtml_ / escapeHrefUrl_로 이스케이프한다.
 */
function buildGuidedDeployHtml_(scriptId, existingUrl) {
    const cleanScriptId = String(scriptId || "").trim();
    const editorUrl = cleanScriptId
        ? ("https://script.google.com/home/projects/" + encodeURIComponent(cleanScriptId) + "/edit")
        : "https://script.google.com/home";
    const safeEditorHref = escapeHrefUrl_(editorUrl);
    const trimmedExisting = String(existingUrl || "").trim();
    const safeExistingUrl = escapeHtml_(trimmedExisting);
    const hasExisting = Boolean(trimmedExisting);
    const existingBannerHtml = hasExisting
        ? `<div class="saved-banner" id="savedUrlBanner">현재 저장된 웹앱 주소: <code id="savedUrlBannerCode">${safeExistingUrl}</code><div class="saved-banner-sub">잘못된 주소가 저장되어 있다면 아래 6단계 칸에 올바른 웹 앱 URL을 붙여 넣고 <strong>저장</strong>을 눌러 덮어쓸 수 있습니다.</div></div>`
        : "";

    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #202124;
      margin: 0;
      padding: 16px 18px;
      background-color: #ffffff;
      font-size: 13px;
      line-height: 1.5;
    }
    .tabs {
      display: flex;
      gap: 6px;
      border-bottom: 1px solid #dadce0;
      margin-bottom: 14px;
    }
    .tab-btn {
      appearance: none;
      border: 1px solid transparent;
      border-bottom: 2px solid transparent;
      background: transparent;
      color: #5f6368;
      font-size: 13px;
      font-weight: 600;
      padding: 8px 14px;
      cursor: pointer;
      border-radius: 6px 6px 0 0;
    }
    .tab-btn[aria-selected="true"] {
      color: #1a73e8;
      border-bottom-color: #1a73e8;
      background: #f1f6fe;
    }
    .tab-panel { display: none; }
    .tab-panel.active { display: block; }
    .saved-banner {
      background: #e8f5e9;
      border: 1px solid #c8e6c9;
      color: #1b5e20;
      border-radius: 6px;
      padding: 8px 10px;
      font-size: 12px;
      margin-bottom: 12px;
      word-break: break-all;
    }
    .saved-banner-sub {
      margin-top: 4px;
      font-size: 11.5px;
      color: #2e7d32;
    }
    .intro {
      color: #5f6368;
      margin: 0 0 12px;
      font-size: 12.5px;
    }
    .step-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .step-card {
      border: 1px solid #e0e3e7;
      border-radius: 8px;
      padding: 10px 12px;
      background: #fafbfc;
      display: grid;
      grid-template-columns: 1fr 164px;
      gap: 10px;
      align-items: center;
    }
    .step-card.full {
      grid-template-columns: 1fr;
    }
    .step-head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 4px;
    }
    .step-num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: #1a73e8;
      color: #ffffff;
      font-size: 12px;
      font-weight: 700;
      flex-shrink: 0;
    }
    .step-title {
      font-weight: 700;
      font-size: 13.5px;
      color: #202124;
    }
    .step-desc {
      margin: 0;
      color: #3c4043;
      font-size: 12.5px;
    }
    .step-svg {
      width: 164px;
      height: 72px;
      border: 1px solid #dadce0;
      border-radius: 6px;
      background: #ffffff;
      display: block;
    }
    .warn-note {
      margin-top: 6px;
      padding: 7px 9px;
      background: #fef7e0;
      border-left: 3px solid #f29900;
      border-radius: 4px;
      font-size: 12px;
      color: #5c3c00;
    }
    .redeploy-note {
      background: #e8f0fe;
      border-left: 3px solid #1a73e8;
      color: #174ea6;
      padding: 9px 11px;
      border-radius: 4px;
      margin-bottom: 12px;
      font-size: 12.5px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 7px 14px;
      border-radius: 6px;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      border: 1px solid transparent;
    }
    .btn-primary {
      background: #1a73e8;
      color: #ffffff;
    }
    .btn-primary:hover { background: #1557b0; }
    .btn-secondary {
      background: #ffffff;
      color: #3c4043;
      border-color: #dadce0;
    }
    .btn-secondary:hover { background: #f1f3f4; }
    .btn-success {
      background: #137333;
      color: #ffffff;
    }
    .btn-success:hover { background: #0d5c28; }
    .btn:disabled { opacity: 0.6; cursor: default; }
    .action-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      margin-top: 8px;
    }
    .url-entry {
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px dashed #dadce0;
    }
    .step6-top {
      display: grid;
      grid-template-columns: 1fr 164px;
      gap: 10px;
      align-items: center;
    }
    .closed-tip {
      margin-top: 6px;
      font-size: 12px;
      color: #5f6368;
    }
    .verify-box {
      margin-top: 8px;
      padding: 8px 10px;
      background: #ffffff;
      border-left: 3px solid #137333;
      border-radius: 4px;
      font-size: 12px;
      color: #1b5e20;
    }
    .url-input-row {
      display: flex;
      gap: 8px;
      margin-top: 6px;
    }
    .url-input {
      flex: 1;
      padding: 8px 10px;
      border: 1px solid #dadce0;
      border-radius: 6px;
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: 12px;
      color: #202124;
    }
    .url-input:focus {
      outline: none;
      border-color: #1a73e8;
    }
    .status-msg {
      margin-top: 6px;
      font-size: 12px;
      min-height: 16px;
    }
    .status-msg.info { color: #174ea6; }
    .status-msg.err { color: #c5221f; font-weight: 600; }
    .status-msg.ok { color: #137333; font-weight: 600; }
    .done-panel {
      display: none;
      border: 1px solid #a8dab5;
      background: #f1f8f3;
      border-radius: 8px;
      padding: 14px;
      margin-top: 12px;
    }
    .done-panel.visible { display: block; }
    .done-title {
      font-size: 15px;
      font-weight: 700;
      color: #137333;
      margin: 0 0 6px;
    }
    .done-url-box {
      background: #ffffff;
      border: 1px solid #c8e6c9;
      border-radius: 6px;
      padding: 8px 10px;
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: 11.5px;
      color: #1a73e8;
      word-break: break-all;
      margin: 8px 0;
    }
    .done-hint {
      font-size: 12px;
      color: #3c4043;
      margin: 8px 0 0;
    }
    .link-subtle {
      background: none;
      border: none;
      color: #1a73e8;
      font-size: 12px;
      cursor: pointer;
      padding: 0;
      text-decoration: underline;
    }
    .footer {
      display: flex;
      justify-content: flex-end;
      margin-top: 14px;
      padding-top: 10px;
      border-top: 1px solid #e8eaed;
    }
    code {
      background: #eceef1;
      padding: 1px 4px;
      border-radius: 4px;
      font-size: 11.5px;
    }
  </style>
      <style>/* [Q1-17] 시트 대화상자 공통: 어절 줄바꿈, 버튼 40px 이상, 주소 한 줄 */body{word-break:keep-all;overflow-wrap:break-word;}button,.btn,.btn-close,.btn-guided,.copy-btn,.btn-copy,.tab-btn{min-height:40px;}.url-box{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;word-break:normal;}</style>
    </head>
<body>
  <div class="tabs" role="tablist" aria-label="웹앱 배포 안내 탭">
    <button type="button" class="tab-btn" id="tabFirst" role="tab" aria-selected="true" aria-controls="panelFirst">처음 배포하기</button>
    <button type="button" class="tab-btn" id="tabRedeploy" role="tab" aria-selected="false" aria-controls="panelRedeploy">코드 수정 후 재배포</button>
  </div>

  ${existingBannerHtml}

  <div id="panelFirst" class="tab-panel active" role="tabpanel" aria-labelledby="tabFirst">
    <p class="intro">Apps Script를 처음 쓰셔도 괜찮습니다. 아래 1~6단계를 차례대로 따라 하면 학생들에게 공유할 웹앱 주소가 만들어집니다.</p>

    <div class="step-list">
      <div class="step-card">
        <div>
          <div class="step-head"><span class="step-num">1</span><span class="step-title">Apps Script 편집기 열기</span></div>
          <p class="step-desc">아래 버튼을 눌러 이 시트에 연결된 Apps Script 편집기를 새 탭으로 엽니다.</p>
          <div class="action-row">
            <a class="btn btn-primary" href="${safeEditorHref}" target="_blank" rel="noopener noreferrer">Apps Script 편집기 열기</a>
          </div>
        </div>
        <svg class="step-svg" viewBox="0 0 164 72" aria-hidden="true">
          <rect x="6" y="8" width="152" height="56" rx="6" fill="#f8f9fa" stroke="#dadce0"/>
          <rect x="6" y="8" width="152" height="16" rx="6" fill="#e8f0fe"/>
          <circle cx="16" cy="16" r="3" fill="#ea4335"/>
          <circle cx="25" cy="16" r="3" fill="#fbbc04"/>
          <circle cx="34" cy="16" r="3" fill="#34a853"/>
          <text x="46" y="19" font-size="8" fill="#174ea6" font-weight="700">Apps Script</text>
          <rect x="16" y="32" width="84" height="6" rx="2" fill="#dadce0"/>
          <rect x="16" y="43" width="60" height="6" rx="2" fill="#e8eaed"/>
          <rect x="116" y="34" width="34" height="16" rx="4" fill="#1a73e8"/>
          <text x="133" y="45" text-anchor="middle" font-size="8" fill="#ffffff" font-weight="700">열기</text>
        </svg>
      </div>

      <div class="step-card">
        <div>
          <div class="step-head"><span class="step-num">2</span><span class="step-title">오른쪽 위 [배포] &gt; [새 배포]</span></div>
          <p class="step-desc">편집기 오른쪽 위의 파란색 <strong>[배포]</strong> 버튼을 누르고 메뉴에서 <strong>[새 배포]</strong>를 선택합니다.</p>
        </div>
        <svg class="step-svg" viewBox="0 0 164 72" aria-hidden="true">
          <rect x="8" y="8" width="148" height="18" rx="4" fill="#f1f3f4"/>
          <rect x="110" y="10" width="42" height="14" rx="3" fill="#1a73e8"/>
          <text x="131" y="20" text-anchor="middle" font-size="8" fill="#ffffff" font-weight="700">배포</text>
          <rect x="92" y="28" width="60" height="36" rx="4" fill="#ffffff" stroke="#dadce0"/>
          <rect x="95" y="31" width="54" height="13" rx="2" fill="#e8f0fe"/>
          <text x="122" y="40" text-anchor="middle" font-size="8" fill="#1a73e8" font-weight="700">새 배포</text>
          <text x="122" y="55" text-anchor="middle" font-size="7.5" fill="#5f6368">배포 관리</text>
        </svg>
      </div>

      <div class="step-card">
        <div>
          <div class="step-head"><span class="step-num">3</span><span class="step-title">유형 '웹 앱' 확인</span></div>
          <p class="step-desc">새 배포 창 왼쪽 <strong>유형 선택</strong>에 보통 <strong>웹 앱</strong>이 이미 골라져 있습니다. 비어 있으면 <strong>톱니바퀴</strong>를 눌러 <strong>웹 앱</strong>을 고릅니다.</p>
        </div>
        <svg class="step-svg" viewBox="0 0 164 72" aria-hidden="true">
          <rect x="10" y="10" width="144" height="52" rx="5" fill="#ffffff" stroke="#dadce0"/>
          <circle cx="28" cy="24" r="7" fill="#e8f0fe" stroke="#1a73e8" stroke-width="1.5"/>
          <circle cx="28" cy="24" r="2.5" fill="#1a73e8"/>
          <text x="41" y="27" font-size="8.5" fill="#3c4043" font-weight="700">유형 선택</text>
          <rect x="20" y="36" width="124" height="18" rx="4" fill="#1a73e8"/>
          <text x="82" y="48" text-anchor="middle" font-size="9" fill="#ffffff" font-weight="700">웹 앱 (Web App)</text>
        </svg>
      </div>

      <div class="step-card">
        <div>
          <div class="step-head"><span class="step-num">4</span><span class="step-title">실행 계정 '나', 액세스 '모든 사용자' 확인</span></div>
          <p class="step-desc">보통 이미 맞춰져 있으니 확인만 합니다. <strong>다음 사용자 인증 정보로 실행</strong>은 <strong>나</strong>, <strong>액세스 권한이 있는 사용자</strong>는 <strong>모든 사용자</strong>여야 합니다.</p>
        </div>
        <svg class="step-svg" viewBox="0 0 164 72" aria-hidden="true">
          <text x="10" y="18" font-size="7.5" fill="#5f6368">다음 사용자 인증 정보로 실행</text>
          <rect x="10" y="21" width="144" height="16" rx="3" fill="#ffffff" stroke="#1a73e8"/>
          <text x="16" y="32" font-size="8.5" fill="#202124" font-weight="700">나 (내 이메일)</text>
          <text x="10" y="48" font-size="7.5" fill="#5f6368">액세스 권한이 있는 사용자</text>
          <rect x="10" y="51" width="144" height="16" rx="3" fill="#e8f5e9" stroke="#137333"/>
          <text x="16" y="62" font-size="8.5" fill="#137333" font-weight="700">모든 사용자</text>
        </svg>
      </div>

      <div class="step-card">
        <div>
          <div class="step-head"><span class="step-num">5</span><span class="step-title">[배포] → [액세스 승인] → 권한 승인</span></div>
          <p class="step-desc">오른쪽 아래 <strong>[배포]</strong>를 누르면 "웹 앱에서 내 데이터에 대한 액세스 권한 부여를 나에게 요청합니다" 창이 뜹니다. <strong>[액세스 승인]</strong>을 누르면 새 창에서 1단계 때와 같은 권한 승인을 한 번 더 합니다.</p>
          <div class="warn-note"><strong>권한 승인 순서:</strong> "Google에서 인증하지 않은 앱"에서 <strong>MoaFolio(안전하지 않음) 앱으로 이동</strong> → "MoaFolio 서비스로 로그인"에서 <strong>[계속]</strong> → <strong>모두 선택</strong> 뒤 맨 아래 <strong>[계속]</strong>. 링크가 안 보이면 먼저 <strong>고급</strong>을 누릅니다. 화면이 영어로 나오면 <strong>Go to MoaFolio (unsafe)</strong> → <strong>Continue</strong>입니다. 내 사본 안의 프로그램이라 누구에게나 나오는 정상 절차입니다.</div>
        </div>
        <svg class="step-svg" viewBox="0 0 164 72" aria-hidden="true">
          <rect x="8" y="8" width="148" height="56" rx="5" fill="#fff8e1" stroke="#f29900"/>
          <polygon points="24,18 32,32 16,32" fill="#f29900"/>
          <text x="24" y="30" text-anchor="middle" font-size="9" fill="#ffffff" font-weight="700">!</text>
          <text x="38" y="28" font-size="8" fill="#5c3c00" font-weight="700">인증하지 않은 앱</text>
          <rect x="16" y="40" width="44" height="16" rx="3" fill="#ffffff" stroke="#f29900"/>
          <text x="38" y="51" text-anchor="middle" font-size="8" fill="#b06000" font-weight="700">고급</text>
          <text x="66" y="51" font-size="8" fill="#5c3c00">&gt;</text>
          <rect x="75" y="40" width="74" height="16" rx="3" fill="#1a73e8"/>
          <text x="112" y="51" text-anchor="middle" font-size="7.5" fill="#ffffff" font-weight="700">앱으로 이동</text>
        </svg>
      </div>

      <div class="step-card full">
        <div>
          <div class="step6-top">
            <div>
              <div class="step-head"><span class="step-num">6</span><span class="step-title">웹 앱 URL 복사해 붙여 넣기 및 저장</span></div>
              <p class="step-desc">배포 완료 창의 <strong>[웹 앱] URL</strong> 옆 <strong>복사</strong> 버튼을 눌러 아래 칸에 붙여 넣고 <strong>[저장]</strong>을 눌러 주세요.</p>
              <p class="closed-tip">배포 창을 이미 닫았다면 편집기 오른쪽 위 <strong>[배포] &gt; [배포 관리]</strong>에서 해당 배포의 <strong>웹 앱 URL</strong>을 복사해 주세요.</p>
            </div>
            <svg class="step-svg" viewBox="0 0 164 72" aria-hidden="true">
              <rect x="6" y="6" width="152" height="60" rx="5" fill="#ffffff" stroke="#dadce0"/>
              <text x="14" y="19" font-size="7.5" fill="#137333" font-weight="700">새 배포 완료</text>
              <text x="14" y="31" font-size="7.5" fill="#5f6368" font-weight="700">웹 앱 · URL</text>
              <rect x="14" y="36" width="102" height="16" rx="3" fill="#f1f3f4" stroke="#dadce0"/>
              <text x="18" y="47" font-size="7" fill="#1a73e8">.../macros/s/.../exec</text>
              <rect x="120" y="36" width="32" height="16" rx="3" fill="#1a73e8"/>
              <text x="136" y="47" text-anchor="middle" font-size="7.5" fill="#ffffff" font-weight="700">복사</text>
              <text x="14" y="61" font-size="6.8" fill="#5f6368">복사 후 아래 입력 칸에 붙여넣기</text>
            </svg>
          </div>

          <div id="urlEntryBox" class="url-entry">
            <label for="guidedUrlInput" style="font-size:12px; font-weight:600; color:#3c4043;">웹 앱 URL (/exec 로 끝나는 주소)</label>
            <div class="url-input-row">
              <input type="text" id="guidedUrlInput" class="url-input" placeholder="https://script.google.com/macros/s/.../exec" value="${hasExisting ? safeExistingUrl : ""}">
              <button type="button" id="btnSaveDeployUrl" class="btn btn-success">저장</button>
            </div>
            <div id="saveStatusMsg" class="status-msg" role="status"></div>
          </div>

          <div id="guidedDonePanel" class="done-panel">
            <div class="done-title">웹앱 주소 저장 완료</div>
            <p class="step-desc">Settings 시트에 웹앱 주소가 저장되었습니다.</p>
            <div id="doneUrlText" class="done-url-box"></div>
            <div class="verify-box"><strong>동작 확인:</strong> 이 주소를 <strong>로그아웃된 창(시크릿 창)</strong>에서 열어 MoaFolio 로비가 보이면 성공입니다.</div>
            <div class="action-row">
              <button type="button" id="btnCopySavedUrl" class="btn btn-primary">주소 복사</button>
              <a id="linkOpenSavedApp" class="btn btn-secondary" href="#" target="_blank" rel="noopener noreferrer">열기</a>
            </div>
            <p class="done-hint">학생들에게 공유할 주소는 시트 상단 <strong>[MoaFolio] &gt; [웹앱 주소 보기·공유]</strong> 메뉴에서 언제든 다시 확인할 수 있습니다.</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div id="panelRedeploy" class="tab-panel" role="tabpanel" aria-labelledby="tabRedeploy">
    <div class="redeploy-note">
      <strong>중요:</strong> 코드를 수정한 뒤 <strong>[새 배포]</strong>를 만들면 주소가 바뀝니다. 기존 학생용 주소를 그대로 유지하려면 반드시 <strong>[배포 관리]</strong>에서 버전을 올려 주세요.
    </div>
    <div class="step-list">
      <div class="step-card">
        <div>
          <div class="step-head"><span class="step-num">1</span><span class="step-title">Apps Script 편집기 열기</span></div>
          <p class="step-desc">편집기에서 수정한 코드를 저장(Ctrl+S)한 상태인지 확인합니다.</p>
          <div class="action-row">
            <a class="btn btn-primary" href="${safeEditorHref}" target="_blank" rel="noopener noreferrer">Apps Script 편집기 열기</a>
          </div>
        </div>
        <svg class="step-svg" viewBox="0 0 164 72" aria-hidden="true">
          <rect x="8" y="8" width="148" height="56" rx="5" fill="#f8f9fa" stroke="#dadce0"/>
          <rect x="108" y="12" width="42" height="14" rx="3" fill="#1a73e8"/>
          <text x="129" y="22" text-anchor="middle" font-size="8" fill="#ffffff" font-weight="700">배포</text>
          <rect x="90" y="30" width="60" height="30" rx="4" fill="#ffffff" stroke="#dadce0"/>
          <text x="120" y="42" text-anchor="middle" font-size="7.5" fill="#5f6368">새 배포</text>
          <rect x="93" y="45" width="54" height="13" rx="2" fill="#e8f0fe"/>
          <text x="120" y="54" text-anchor="middle" font-size="8" fill="#1a73e8" font-weight="700">배포 관리</text>
        </svg>
      </div>

      <div class="step-card">
        <div>
          <div class="step-head"><span class="step-num">2</span><span class="step-title">[배포] &gt; [배포 관리] &gt; 연필(수정)</span></div>
          <p class="step-desc">현재 사용 중인 웹 앱 배포를 선택하고 오른쪽 위의 <strong>연필(수정)</strong> 아이콘을 누릅니다.</p>
        </div>
        <svg class="step-svg" viewBox="0 0 164 72" aria-hidden="true">
          <rect x="10" y="10" width="144" height="52" rx="5" fill="#ffffff" stroke="#dadce0"/>
          <text x="20" y="28" font-size="8.5" fill="#202124" font-weight="700">웹 앱 배포</text>
          <circle cx="136" cy="24" r="10" fill="#e8f0fe" stroke="#1a73e8"/>
          <path d="M132 28 L134 23 L139 18 L141 20 L136 25 Z" fill="#1a73e8"/>
          <text x="20" y="46" font-size="7.5" fill="#5f6368">오른쪽 위 연필 아이콘 클릭</text>
        </svg>
      </div>

      <div class="step-card">
        <div>
          <div class="step-head"><span class="step-num">3</span><span class="step-title">버전 '새 버전' 선택 후 [배포]</span></div>
          <p class="step-desc"><strong>버전</strong> 항목을 <strong>새 버전</strong>으로 바꾸고 <strong>[배포]</strong>를 누르면 기존 주소 그대로 최신 코드가 적용됩니다.</p>
        </div>
        <svg class="step-svg" viewBox="0 0 164 72" aria-hidden="true">
          <text x="12" y="20" font-size="7.5" fill="#5f6368">버전</text>
          <rect x="12" y="24" width="90" height="18" rx="3" fill="#e8f0fe" stroke="#1a73e8"/>
          <text x="20" y="36" font-size="8.5" fill="#1a73e8" font-weight="700">새 버전</text>
          <rect x="110" y="24" width="42" height="18" rx="4" fill="#137333"/>
          <text x="131" y="36" text-anchor="middle" font-size="8.5" fill="#ffffff" font-weight="700">배포</text>
          <text x="12" y="57" font-size="7.5" fill="#137333" font-weight="600">웹앱 주소는 그대로 유지됩니다</text>
        </svg>
      </div>
    </div>
  </div>

  <div class="footer">
    <button type="button" id="btnCloseGuided" class="btn btn-secondary">닫기</button>
  </div>

  <script>
    (function () {
      var tabFirst = document.getElementById('tabFirst');
      var tabRedeploy = document.getElementById('tabRedeploy');
      var panelFirst = document.getElementById('panelFirst');
      var panelRedeploy = document.getElementById('panelRedeploy');

      function selectTab(which) {
        var isFirst = which === 'first';
        tabFirst.setAttribute('aria-selected', isFirst ? 'true' : 'false');
        tabRedeploy.setAttribute('aria-selected', isFirst ? 'false' : 'true');
        panelFirst.classList.toggle('active', isFirst);
        panelRedeploy.classList.toggle('active', !isFirst);
      }

      tabFirst.addEventListener('click', function () { selectTab('first'); });
      tabRedeploy.addEventListener('click', function () { selectTab('redeploy'); });

      var urlInput = document.getElementById('guidedUrlInput');
      var btnSave = document.getElementById('btnSaveDeployUrl');
      var saveStatusMsg = document.getElementById('saveStatusMsg');
      var donePanel = document.getElementById('guidedDonePanel');
      var doneUrlText = document.getElementById('doneUrlText');
      var btnCopy = document.getElementById('btnCopySavedUrl');
      var linkOpen = document.getElementById('linkOpenSavedApp');
      var savedUrlBannerCode = document.getElementById('savedUrlBannerCode');

      function setMsg(el, cls, text) {
        el.className = 'status-msg ' + cls;
        el.textContent = text || '';
      }

      btnSave.addEventListener('click', function () {
        var val = String(urlInput.value || '').trim();
        if (!val) {
          setMsg(saveStatusMsg, 'err', '웹 앱 URL을 입력해 주세요.');
          urlInput.focus();
          return;
        }
        btnSave.disabled = true;
        btnSave.textContent = '저장 중';
        setMsg(saveStatusMsg, 'info', '주소를 검증하고 Settings 시트에 저장하는 중입니다...');
        google.script.run
          .withSuccessHandler(function (res) {
            btnSave.disabled = false;
            btnSave.textContent = '저장';
            if (res && res.success && res.url) {
              setMsg(saveStatusMsg, 'ok', '저장되었습니다.');
              if (savedUrlBannerCode) {
                savedUrlBannerCode.textContent = res.url;
              }
              doneUrlText.textContent = res.url;
              linkOpen.setAttribute('href', res.url);
              donePanel.classList.add('visible');
            } else {
              setMsg(saveStatusMsg, 'err', (res && res.message) || '저장에 실패했습니다.');
            }
          })
          .withFailureHandler(function (err) {
            btnSave.disabled = false;
            btnSave.textContent = '저장';
            setMsg(saveStatusMsg, 'err', (err && err.message) ? err.message : '저장 중 오류가 발생했습니다.');
          })
          .saveGuidedDeployUrl(val);
      });

      btnCopy.addEventListener('click', function () {
        var text = String(doneUrlText.textContent || '').trim();
        if (!text) return;
        function markCopied() {
          var orig = btnCopy.textContent;
          btnCopy.textContent = '복사 완료';
          setTimeout(function () { btnCopy.textContent = orig; }, 1500);
        }
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(text).then(markCopied).catch(function () {
            var ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            markCopied();
          });
        } else {
          var ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          markCopied();
        }
      });

      document.getElementById('btnCloseGuided').addEventListener('click', function () {
        google.script.host.close();
      });
    })();
  </script>
</body>
</html>`;
}

/* ===== 옛 시트 미리 점검(읽기 전용) =====
 * 옛 MoaFolio 시트를 새 시트로 옮기기 전에 개수와 문제를 보여 준다. 옛 시트·지금 시트·Drive 어디에도 쓰지 않는다.
 * 칸은 위치가 아니라 머리글 이름으로 찾는다(시트마다 칸 순서가 다르다). */
const MIGRATION_DRIVE_CHECK_MS_ = 60 * 1000; // 첨부 파일 확인에 쓰는 최대 시간. 넘으면 확인한 만큼만 알린다.
const MIGRATION_SHEETS_ = [
    { name: "Boards", required: ["Board_ID", "Board_Name"], known: BOARDS_BASE_HEADERS.concat(SOFT_DELETE_COLUMNS, BOARD_POLICY_COLUMNS, BOARD_THEME_COLUMNS, BOARD_COVER_COLUMNS, BOARD_JOIN_COLUMNS, BOARD_VIEW_COLUMNS, BOARD_SCOPE_COLUMNS, BOARD_PERMISSION_COLUMNS) },
    { name: "Topics", required: ["Board_ID", "Topic_Name"], known: TOPICS_BASE_HEADERS.concat(SOFT_DELETE_COLUMNS, TOPIC_M4_COLUMNS) },
    { name: "Posts", required: ["Board_ID", "Post_ID", "Topic", "Content"], known: POSTS_BASE_HEADERS.concat(SOFT_DELETE_COLUMNS, POST_M4_COLUMNS, POST_M5_COLUMNS) },
    { name: "Comments", required: ["Post_ID", "Comment_Content"], known: COMMENTS_BASE_HEADERS.concat(SOFT_DELETE_COLUMNS) },
    { name: "Reactions", optional: true, required: ["Post_ID", "User_ID"], known: REACTIONS_HEADERS },
    { name: "Users", optional: true, required: ["User_ID", "User_Name"], known: USERS_BASE_HEADERS.concat(["Status"]) },
    { name: "Board_Permissions", optional: true, required: ["Board_ID", "User_ID"], known: BOARD_PERMS_BASE_HEADERS }
];

/** 시트 주소나 ID에서 스프레드시트 ID만 꺼낸다. 모양이 맞지 않으면 "". */
function parseSpreadsheetIdInput_(raw) {
    const text = String(raw || "").trim();
    const fromUrl = text.match(/\/spreadsheets\/(?:u\/\d+\/)?d\/([A-Za-z0-9_-]{20,})/);
    if (fromUrl) return fromUrl[1];
    return /^[A-Za-z0-9_-]{20,}$/.test(text) ? text : "";
}

/** 탭 하나를 읽어 { exists, headers, rows }로 돌려준다. 머리글이 겹치면 첫 칸을 쓰고, 완전히 빈 줄은 뺀다. */
function readMigrationTable_(ss, sheetName) {
    const sheet = ss.getSheetByName(sheetName);
    if (!sheet) return { exists: false, headers: [], rows: [] };
    if (sheet.getLastRow() < 1 || sheet.getLastColumn() < 1) return { exists: true, headers: [], rows: [] };
    const values = sheet.getDataRange().getValues();
    const headers = values[0].map(function (h) { return normalizeSheetText_(h); });
    const rows = [];
    for (let i = 1; i < values.length; i++) {
        const obj = {};
        let hasValue = false;
        for (let c = 0; c < headers.length; c++) {
            if (!headers[c] || Object.prototype.hasOwnProperty.call(obj, headers[c])) continue;
            obj[headers[c]] = values[i][c];
            if (normalizeSheetText_(values[i][c]) !== "") hasValue = true;
        }
        if (hasValue) rows.push(obj);
    }
    return { exists: true, headers: headers, rows: rows };
}

/** 첨부 파일이 열리는지와 크기를 확인한다(읽기만). 시간이 다 되면 멈추고 확인한 개수를 돌려준다. */
function checkMigrationFiles_(fileIds, maxMs) {
    const started = Date.now();
    const out = { total: fileIds.length, checked: 0, unavailable: 0, trashed: 0, bytes: 0 };
    for (let i = 0; i < fileIds.length; i++) {
        if (Date.now() - started >= maxMs) break;
        try {
            const file = DriveApp.getFileById(fileIds[i]);
            if (file.isTrashed()) out.trashed++;
            out.bytes += Number(file.getSize()) || 0;
        } catch (e) {
            out.unavailable++;
        }
        out.checked++;
    }
    return out;
}

/**
 * 옛 시트(source)를 지금 시트(target)와 견주어 옮길 개수와 문제를 정리한다. 두 시트 모두 읽기만 한다.
 * issues의 level: block(옮길 수 없음) | warn(옮긴 뒤 할 일이 있음) | info(알아 둘 것)
 */
function buildMigrationPrecheck_(source, target, maxDriveMs) {
    const issues = [];
    const add = function (level, text) { issues.push({ level: level, text: text }); };
    const text = normalizeSheetText_;
    const tables = {};

    MIGRATION_SHEETS_.forEach(function (def) {
        const table = readMigrationTable_(source, def.name);
        tables[def.name] = table;
        if (!table.exists) {
            if (!def.optional) add("block", "'" + def.name + "' 탭이 없습니다. MoaFolio 시트가 맞는지 확인해 주세요.");
            return;
        }
        // 한 번도 쓰지 않은 선택 탭은 비어 있어도 문제가 아니다.
        if (def.optional && table.rows.length === 0) return;
        const missing = def.required.filter(function (h) { return table.headers.indexOf(h) === -1; });
        if (missing.length > 0) {
            add("block", "'" + def.name + "' 탭 첫 줄에 필요한 제목이 없습니다: " + missing.join(", "));
        }
        const unknown = table.headers.filter(function (h, i) {
            return h && def.known.indexOf(h) === -1 && table.headers.indexOf(h) === i;
        });
        if (unknown.length > 0) {
            add("info", "'" + def.name + "' 탭의 직접 만든 칸은 옮기지 않습니다: " + unknown.join(", "));
        }
        const repeated = table.headers.filter(function (h, i) { return h && table.headers.indexOf(h) !== i; });
        if (repeated.length > 0) {
            add("warn", "'" + def.name + "' 탭에 같은 제목의 칸이 둘 이상입니다(왼쪽 칸만 씁니다): " + repeated.join(", "));
        }
    });

    const counts = {
        boards: 0, topics: 0, posts: 0, comments: 0, reactions: 0,
        users: 0, permissions: 0, files: 0, trashedBoards: 0, trashedPosts: 0
    };
    const blocked = function () { return issues.some(function (it) { return it.level === "block"; }); };
    if (blocked()) return { ok: false, counts: counts, boards: [], issues: issues, files: null };

    // 프로젝트
    const activeBoards = new Set();
    const allBoards = new Set();
    const boardNames = [];
    const fileIds = new Set();
    let badFileCells = 0;
    let duplicateBoards = 0;
    let noIdRows = 0;
    const addFile = function (raw) {
        const value = text(raw);
        const lower = value.toLowerCase();
        if (!value || lower === "local_temp" || lower === "auto" || lower === "none") return;
        const id = normalizeShareFileId_(value);
        if (id) fileIds.add(id); else badFileCells++;
    };
    const targetBoards = new Set(readMigrationTable_(target, "Boards").rows.map(function (r) { return text(r.Board_ID); }));
    let alreadyHere = 0;
    tables.Boards.rows.forEach(function (row) {
        const id = text(row.Board_ID);
        if (!id) { noIdRows++; return; }
        if (allBoards.has(id)) { duplicateBoards++; return; }
        allBoards.add(id);
        if (isRowDeleted_(row.Status)) { counts.trashedBoards++; return; }
        activeBoards.add(id);
        counts.boards++;
        boardNames.push(text(row.Board_Name) || "(이름 없음)");
        if (targetBoards.has(id)) alreadyHere++;
        // Board_Cover는 올린 표지나 이 프로젝트 글의 사진 중 하나를 가리키므로 따로 세지 않는다.
        parseCoverUploadIdList_(row.Board_Cover_File_IDs).forEach(addFile);
    });

    // 주제
    tables.Topics.rows.forEach(function (row) {
        if (!isRowDeleted_(row.Status) && activeBoards.has(text(row.Board_ID))) counts.topics++;
    });

    // 글
    const activePosts = new Set();
    const allPosts = new Set();
    let orphanPosts = 0;
    let duplicatePosts = 0;
    let guestPosts = 0;
    tables.Posts.rows.forEach(function (row) {
        const id = text(row.Post_ID);
        const boardId = text(row.Board_ID);
        if (!id) { noIdRows++; return; }
        if (allPosts.has(id)) { duplicatePosts++; return; }
        allPosts.add(id);
        if (!allBoards.has(boardId)) { orphanPosts++; return; }
        if (isRowDeleted_(row.Status) || !activeBoards.has(boardId)) { counts.trashedPosts++; return; }
        activePosts.add(id);
        counts.posts++;
        if (text(row.Author_ID).indexOf("guest_") === 0) guestPosts++;
        addFile(row.File_ID);
    });

    // 댓글·좋아요: 옮길 글에 달린 것만
    let orphanComments = 0;
    tables.Comments.rows.forEach(function (row) {
        const postId = text(row.Post_ID);
        if (!allPosts.has(postId)) { orphanComments++; return; }
        if (!isRowDeleted_(row.Status) && activePosts.has(postId)) counts.comments++;
    });
    tables.Reactions.rows.forEach(function (row) {
        if (activePosts.has(text(row.Post_ID))) counts.reactions++;
    });

    // 학생
    const targetUserIds = new Set();
    const targetUserNames = new Set();
    readMigrationTable_(target, "Users").rows.forEach(function (row) {
        targetUserIds.add(text(row.User_ID));
        targetUserNames.add(text(row.User_Name));
    });
    let hashedPasswords = 0;
    let sameStudents = 0;
    let sameNames = 0;
    tables.Users.rows.forEach(function (row) {
        const id = text(row.User_ID);
        if (!id) { noIdRows++; return; }
        counts.users++;
        if (targetUserIds.has(id)) { sameStudents++; return; }
        if (targetUserNames.has(text(row.User_Name))) sameNames++;
        if (isHashedStudentPassword_(row.Password)) hashedPasswords++;
    });
    tables.Board_Permissions.rows.forEach(function (row) {
        if (activeBoards.has(text(row.Board_ID)) && text(row.User_ID) && text(row.Permission_Level)) counts.permissions++;
    });

    counts.files = fileIds.size;
    const files = checkMigrationFiles_(Array.from(fileIds), maxDriveMs === undefined ? MIGRATION_DRIVE_CHECK_MS_ : maxDriveMs);

    if (counts.boards === 0) add("block", "옮길 프로젝트가 없습니다.");
    if (alreadyHere > 0) add("warn", "프로젝트 " + alreadyHere + "개는 이미 지금 시트에 있습니다. 또 옮기면 겹치므로 건너뛰어야 합니다.");
    if (hashedPasswords > 0) add("warn", "학생 " + hashedPasswords + "명은 비밀번호를 그대로 옮길 수 없습니다. 새 시트에서 임시 비밀번호를 줘야 합니다.");
    if (sameStudents > 0) add("info", "학생 " + sameStudents + "명은 이미 지금 시트에 있습니다.");
    if (sameNames > 0) add("warn", "지금 시트의 학생과 이름이 같은 학생이 " + sameNames + "명 있습니다. 같은 사람인지 확인해야 합니다.");
    if (files.unavailable > 0) add("warn", "첨부 파일 " + files.unavailable + "개를 열 수 없습니다. 지워졌거나 이 계정에 권한이 없습니다.");
    if (files.trashed > 0) add("warn", "첨부 파일 " + files.trashed + "개가 Drive 휴지통에 있습니다. 완전히 지워지기 전에 복원해 주세요.");
    if (badFileCells > 0) add("warn", "첨부 칸 " + badFileCells + "개는 파일 번호 모양이 아니어서 옮길 수 없습니다.");
    if (files.checked < files.total) add("info", "시간이 모자라 첨부 파일 " + files.total + "개 중 " + files.checked + "개만 확인했습니다.");
    if (duplicateBoards + duplicatePosts > 0) add("warn", "번호가 겹치는 줄이 있습니다(프로젝트 " + duplicateBoards + "개, 글 " + duplicatePosts + "개). 첫 줄만 셌습니다.");
    if (noIdRows > 0) add("warn", "번호가 비어 있는 줄 " + noIdRows + "개는 옮길 수 없습니다.");
    if (orphanPosts + orphanComments > 0) add("info", "주인 없는 줄은 옮기지 않습니다(프로젝트가 없는 글 " + orphanPosts + "개, 글이 없는 댓글 " + orphanComments + "개).");
    if (guestPosts > 0) add("info", "로그인하지 않은 손님이 쓴 글 " + guestPosts + "개는 옮긴 뒤 쓴 사람이 고칠 수 없습니다. 교사는 고칠 수 있습니다.");
    if (counts.trashedBoards + counts.trashedPosts > 0) add("info", "휴지통에 있는 프로젝트 " + counts.trashedBoards + "개와 글 " + counts.trashedPosts + "개는 옮길 개수에 넣지 않았습니다.");
    add("info", "새 시트는 웹앱 주소가 달라서 학생에게 주소와 QR을 다시 나눠 줘야 합니다.");

    return { ok: !blocked(), counts: counts, boards: boardNames, issues: issues, files: files };
}

function formatMigrationBytes_(bytes) {
    const mb = (Number(bytes) || 0) / (1024 * 1024);
    if (mb >= 1024) return (mb / 1024).toFixed(1) + "GB";
    if (mb >= 1) return mb.toFixed(1) + "MB";
    return Math.ceil((Number(bytes) || 0) / 1024) + "KB";
}

/** 점검 결과 창. 학생 이름은 넣지 않고 개수만 보여 준다. */
function buildMigrationPrecheckHtml_(result, sourceName) {
    const c = result.counts;
    const f = result.files;
    const rows = [
        ["프로젝트", c.boards], ["주제", c.topics], ["글", c.posts], ["댓글", c.comments], ["좋아요", c.reactions],
        ["학생", c.users], ["학생 권한", c.permissions],
        ["첨부 파일", c.files + (f && f.checked > 0 ? " (확인한 " + f.checked + "개 " + formatMigrationBytes_(f.bytes) + ")" : "")]
    ];
    const section = function (level, title) {
        const list = result.issues.filter(function (it) { return it.level === level; });
        if (list.length === 0) return "";
        return "<h3 class='" + level + "'>" + title + "</h3><ul>" + list.map(function (it) {
            return "<li>" + escapeHtml_(it.text) + "</li>";
        }).join("") + "</ul>";
    };
    const countsHtml = result.files
        ? "<h3>옮길 수 있는 것</h3><table>" + rows.map(function (r) {
            return "<tr><th>" + escapeHtml_(r[0]) + "</th><td>" + escapeHtml_(r[1]) + "</td></tr>";
        }).join("") + "</table>"
        : "";
    const boardsHtml = result.boards.length > 0
        ? "<details><summary>프로젝트 이름 보기</summary><ul>" + result.boards.map(function (n) {
            return "<li>" + escapeHtml_(n) + "</li>";
        }).join("") + "</ul></details>"
        : "";
    return "<!DOCTYPE html><html><head><base target='_top'><meta charset='utf-8'><style>"
        + "body{font-family:sans-serif;font-size:14px;line-height:1.6;color:#1f2937;margin:0;padding:4px 8px}"
        + "h3{font-size:15px;margin:16px 0 6px}h3.block{color:#b91c1c}h3.warn{color:#92400e}"
        + "table{border-collapse:collapse;width:100%}th,td{border-bottom:1px solid #e5e7eb;padding:5px 4px;text-align:left}th{width:40%;font-weight:600}"
        + "ul{margin:0;padding-left:20px}li{margin:3px 0}summary{cursor:pointer;margin-top:10px}.note{color:#4b5563}"
        + "button{margin-top:16px;min-height:40px;padding:0 20px;font-size:14px}"
        + "</style></head><body>"
        + "<p><b>" + escapeHtml_(sourceName) + "</b><br><span class='note'>읽기만 했습니다. 두 시트 모두 바뀐 것이 없습니다.</span></p>"
        + section("block", "옮길 수 없는 이유")
        + countsHtml + boardsHtml
        + section("warn", "옮기기 전에 챙길 것")
        + section("info", "알아 둘 것")
        + "<button type='button' onclick='google.script.host.close()'>닫기</button>"
        + "</body></html>";
}

/** [MoaFolio] 메뉴: 옛 시트 미리 점검(읽기 전용). */
function precheckOldSheetMenu() {
    const ui = requireSheetUi_();
    const title = "옛 시트 미리 점검 (읽기 전용)";
    const answer = ui.prompt(
        title,
        "예전에 쓰던 MoaFolio 시트의 주소를 붙여 넣어 주세요.\n옮길 수 있는 개수와 미리 챙길 것을 보여 줍니다. 두 시트 모두 바꾸지 않습니다.",
        ui.ButtonSet.OK_CANCEL
    );
    if (answer.getSelectedButton() !== ui.Button.OK) return;
    const sourceId = parseSpreadsheetIdInput_(answer.getResponseText());
    if (!sourceId) {
        ui.alert(title, "시트 주소가 아닙니다. 옛 시트를 연 뒤 주소창의 주소를 모두 복사해 붙여 넣어 주세요.", ui.ButtonSet.OK);
        return;
    }
    const target = getSpreadsheet_();
    if (sourceId === target.getId()) {
        ui.alert(title, "지금 열려 있는 시트의 주소입니다. 예전에 쓰던 시트의 주소를 넣어 주세요.", ui.ButtonSet.OK);
        return;
    }
    target.toast("옛 시트를 읽고 있습니다. 첨부 파일이 많으면 1분 넘게 걸릴 수 있습니다.", title, -1);
    let source = null;
    try {
        source = SpreadsheetApp.openById(sourceId);
    } catch (e) {
        console.warn("옛 시트 열기 실패: ", e);
        target.toast("옛 시트를 열지 못했습니다.", title, 3);
        ui.alert(title, "옛 시트를 열 수 없습니다. 주소가 맞는지, 지금 계정에 그 시트를 볼 권한이 있는지 확인해 주세요.", ui.ButtonSet.OK);
        return;
    }
    try {
        const result = buildMigrationPrecheck_(source, target);
        const html = HtmlService.createHtmlOutput(buildMigrationPrecheckHtml_(result, source.getName())).setWidth(520).setHeight(620);
        target.toast("점검을 마쳤습니다.", title, 3);
        ui.showModalDialog(html, title);
    } catch (e) {
        console.error("옛 시트 미리 점검 실패: ", e);
        target.toast("점검하지 못했습니다.", title, 3);
        ui.alert(title, "점검하지 못했습니다. 두 시트 모두 바뀐 것은 없습니다.\n\n" + (e && e.message ? e.message : e), ui.ButtonSet.OK);
    }
}

/**
 * 메뉴에서 호출: 웹앱 배포 주소(운영용) 확인 모달 표시
 */
/**
 * 시트 메뉴: 시트를 직접 고친 뒤(행 삭제 등 onEdit가 없는 변경 포함) 앱 화면에 바로 반영되게 모든 캐시를 비운다.
 * 데이터는 바꾸지 않는다.
 */
/**
 * [2026-12-13] 시트 메뉴: 새 버전 확인. 보관값을 쓰지 않고 바로 확인한다.
 * (시트를 열 때 자동 확인은 하지 않는다. onOpen 같은 단순 트리거에서는 외부 요청을 할 수 없다.)
 * 교사가 직접 누르는 것이므로 latest.json의 check(주기·중지)와 상관없이 늘 확인한다.
 */
function checkForUpdateMenu() {
    const ui = requireSheetUi_();
    const title = "새 버전 확인";
    const redeploySteps = "편집기에서 [배포] → [배포 관리] → 연필 → 버전 '새 버전' → [배포]를 눌러 주세요.\n([새 배포]를 누르면 학생 주소가 바뀌니 누르지 마세요.)";

    // 1) 저장된 파일끼리 버전이 맞는지
    const outdated = findOutdatedFiles_();
    if (outdated.files.length > 0) {
        ui.alert(
            "업데이트가 덜 끝났어요",
            "아래 파일이 아직 옛 내용이거나 다른 파일의 내용이에요.\n\n" +
            outdated.files.map(function (f) { return "· " + f; }).join("\n") +
            "\n\n[확장 프로그램] → [Apps Script]에서 이 파일의 내용을 모두 지우고 v" + outdated.newest +
            " 파일 내용을 붙여 넣은 뒤 Ctrl+S로 저장하고, 이 메뉴를 다시 눌러 확인해 주세요. 학생 글과 사진은 그대로예요.",
            ui.ButtonSet.OK
        );
        return;
    }

    // 2) 학생이 여는 주소에 무엇이 배포돼 있는지
    const settings = getAppSettings_();
    const copied = isCopiedSheet_(settings.Sheet_ID);
    const live = copied ? { state: "none", version: "", sameSheet: true } : probeDeployedWebApp_(settings.Web_App_URL);
    if (live.state === "ok" && !live.sameSheet) {
        ui.alert(
            "저장된 웹앱 주소가 이 시트의 것이 아니에요",
            "지금 저장된 주소를 열면 다른 시트의 MoaFolio가 나와요. 시트를 복사했을 때 원래 시트의 주소가 따라온 것일 수 있어요.\n\n" +
            "[MoaFolio] → [2단계: 웹앱 배포 안내 (권장)]에서 이 시트를 배포하고 새 주소를 저장해 주세요.",
            ui.ButtonSet.OK
        );
        return;
    }
    const notDeployed = live.state === "old" || (live.state === "ok" && compareAppVersions_(live.version, APP_VERSION) < 0);
    let liveLine = "";
    if (notDeployed) {
        liveLine = "저장된 코드는 v" + APP_VERSION + "인데 학생이 여는 화면은 아직 v" + live.version + "이에요. " + redeploySteps;
    } else if (live.state === "ok") {
        liveLine = "학생이 여는 화면: v" + live.version;
    } else if (live.state === "unknown") {
        liveLine = "학생이 여는 화면의 버전은 확인하지 못했어요. 웹앱 화면 맨 아래의 버전을 직접 봐 주세요.";
    }
    const withLive = function (text) { return text + (liveLine ? "\n\n" + liveLine : ""); };

    // 3) 더 새 버전이 나왔는지
    const latest = getLatestReleaseInfo_(true);
    if (latest && compareAppVersions_(latest.version, APP_VERSION) > 0) {
        const lines = [
            "새 버전 v" + latest.version + (latest.date ? " (" + latest.date + ")" : "") + "이 나왔습니다. 지금 버전: v" + APP_VERSION,
            ""
        ];
        if (latest.title) lines.push(latest.title);
        latest.notes.forEach(function (n) { lines.push("· " + n); });
        lines.push("");
        lines.push("바꾸는 방법: " + (latest.guideUrl || latest.releaseUrl || "GitHub 저장소의 사용 설명서 '새 버전으로 바꾸기'"));
        if (latest.releaseUrl) lines.push("바뀐 점 전체: " + latest.releaseUrl);
        ui.alert("새 버전이 있습니다", withLive(lines.join("\n")), ui.ButtonSet.OK);
        return;
    }
    if (notDeployed) {
        ui.alert("아직 배포하지 않았어요", liveLine, ui.ButtonSet.OK);
        return;
    }
    if (!latest) {
        ui.alert(title, withLive("지금은 최신 버전 정보를 가져오지 못했습니다. 잠시 뒤 다시 시도해 주세요.\n\n지금 버전: v" + APP_VERSION), ui.ButtonSet.OK);
        return;
    }
    ui.alert(title, withLive("지금 최신 버전(v" + APP_VERSION + ")을 쓰고 있습니다."), ui.ButtonSet.OK);
}

function refreshAppDataMenu() {
    // 웹앱(google.script.run)에서 부르면 여기서 막힌다(시트 메뉴 전용).
    requireSheetUi_();
    const steps = [
        function () { invalidateSettingsCache_(); },
        function () { invalidateBoardsMetaCache_(); },
        function () { invalidateTopicsMetaCache_(); },
        function () { invalidatePostsMetaCache_(); },
        function () { invalidateLobbyCountsCache_(); },
        function () { invalidateUsersCache_(); },
        function () { invalidateBoardPermissionsCache_(); },
        function () { clearCache_(); },
        function () { bumpLobbyVersion_(); },
        function () {
            // 열린 프로젝트 화면도 다음 자동 확인에서 다시 불러오게 보드별 버전을 올린다.
            readBoardsMeta_().forEach(function (b) {
                const bid = String(b.Board_ID || "").trim();
                if (bid) bumpBoardVersion_(bid);
            });
        }
    ];
    let failed = 0;
    for (let i = 0; i < steps.length; i++) {
        try { steps[i](); } catch (e) { failed++; console.error("화면 데이터 새로 고침 단계 실패: ", e); }
    }
    try {
        SpreadsheetApp.getActiveSpreadsheet().toast(
            failed === 0 ? "앱 화면이 시트의 최신 내용으로 새로 고쳐집니다. (열린 화면은 몇 초 안에 바뀝니다)" : "일부 새로 고침에 실패했습니다. 잠시 뒤 다시 눌러 주세요.",
            "MoaFolio",
            6
        );
    } catch (e) {}
    return failed === 0;
}

// ============================================================
// [v1.6.7] 첨부파일 공유 상태 점검 (읽기 전용, 시트 메뉴)
// 공유를 바꾸거나 파일·폴더를 지우는 호출(setSharing·setTrashed·삭제)은 하지 않는다.
// 결과는 Drive_Share_Report 탭에 실행마다 덮어쓴다. 시간이 모자라면 멈춘 곳을 남기고 다음 실행에서 이어 간다.
// ============================================================
const DRIVE_SHARE_REPORT_SHEET = "Drive_Share_Report";
const DRIVE_SHARE_AUDIT_BUDGET_MS = 4 * 60 * 1000;
const DRIVE_SHARE_AUDIT_CURSOR_KEY = "DRIVE_SHARE_AUDIT_CURSOR";
const DRIVE_SHARE_REPORT_HEADER = ["분류", "공유 상태", "이름", "파일·폴더 ID", "프로젝트 ID", "글 ID", "메모", "Drive 주소"];
const DRIVE_SHARE_CAT = {
    TRASH_PUBLIC: "휴지통인데 공개",
    REPLACED_PUBLIC: "교체된 옛 파일인데 공개",
    ORPHAN: "고아 후보",
    FOLDER_PUBLIC: "링크 공유가 켜진 폴더",
    ACTIVE: "활성",
    UNREADABLE: "확인하지 못함"
};
const DRIVE_SHARE_CAT_ORDER = [
    DRIVE_SHARE_CAT.TRASH_PUBLIC,
    DRIVE_SHARE_CAT.REPLACED_PUBLIC,
    DRIVE_SHARE_CAT.ORPHAN,
    DRIVE_SHARE_CAT.FOLDER_PUBLIC,
    DRIVE_SHARE_CAT.ACTIVE,
    DRIVE_SHARE_CAT.UNREADABLE
];

/** 공유 범위 값(DriveApp.Access)을 글자로. PRIVATE가 아니면 링크나 도메인으로 열린다. */
function driveAccessText_(access) {
    return access === undefined || access === null ? "" : String(access).trim().toUpperCase();
}

function isDriveAccessPublic_(accessText) {
    return Boolean(accessText) && accessText !== "PRIVATE";
}

function describeDriveAccess_(accessText, permissionText) {
    if (!accessText) return "알 수 없음";
    if (accessText === "PRIVATE") return "비공개(제한됨)";
    const perm = permissionText ? " · " + permissionText : "";
    if (accessText === "ANYONE_WITH_LINK") return "링크가 있는 모든 사용자" + perm;
    if (accessText === "ANYONE") return "웹에 공개" + perm;
    if (accessText === "DOMAIN_WITH_LINK") return "링크가 있는 같은 학교·조직 사용자" + perm;
    if (accessText === "DOMAIN") return "같은 학교·조직에 공개" + perm;
    return accessText + perm;
}

/** Drive 파일·폴더의 공유 상태를 읽기만 한다(값을 못 읽으면 빈 값). */
function readDriveSharing_(item) {
    let access = "";
    let permission = "";
    let trashed = false;
    try { access = driveAccessText_(item.getSharingAccess()); } catch (e) { access = ""; }
    try { permission = driveAccessText_(item.getSharingPermission()); } catch (e) { permission = ""; }
    try { trashed = typeof item.isTrashed === "function" && item.isTrashed() === true; } catch (e) { trashed = false; }
    return { access: access, permission: permission, trashed: trashed };
}

/** 시트 글자 칸에 그대로 쓰도록 수식처럼 보이는 값 앞에 작은따옴표를 붙인다. */
function sheetSafeText_(value) {
    const text = value === undefined || value === null ? "" : String(value);
    return /^[=+\-@]/.test(text) ? "'" + text : text;
}

/**
 * Posts·Boards 시트에서 첨부 파일 ID가 어디에 쓰이는지 모은다.
 * active: 활성 글의 File_ID, 활성 프로젝트의 대표 이미지(Board_Cover·Board_Cover_File_IDs)
 * trash: 휴지통(Status=Deleted) 글·프로젝트의 같은 칸
 * replaced: 글의 Replaced_File_IDs(교체·제거된 옛 첨부)
 */
function collectDriveFileRefs_() {
    const refs = {};
    function addRef(rawId, role, boardId, postId) {
        const fid = normalizeSheetText_(rawId);
        if (!fid || fid === "local_temp") return;
        if (!Object.prototype.hasOwnProperty.call(refs, fid)) {
            refs[fid] = { active: false, trash: false, replaced: false, boardIds: [], postIds: [] };
        }
        const ref = refs[fid];
        ref[role] = true;
        if (boardId && ref.boardIds.indexOf(boardId) === -1) ref.boardIds.push(boardId);
        if (postId && ref.postIds.indexOf(postId) === -1) ref.postIds.push(postId);
    }

    const posts = readContentRows_("Posts");
    for (let i = 0; i < posts.length; i++) {
        const row = posts[i];
        const bid = String(row.Board_ID || "").trim();
        const pid = String(row.Post_ID || "").trim();
        addRef(row.File_ID, isRowDeleted_(row.Status) ? "trash" : "active", bid, pid);
        const replaced = parseCoverUploadIdList_(row.Replaced_File_IDs);
        for (let r = 0; r < replaced.length; r++) addRef(replaced[r], "replaced", bid, pid);
    }

    const boards = getSheetDataAsObjects_(getSheet_("Boards"));
    for (let i = 0; i < boards.length; i++) {
        const row = boards[i];
        const bid = String(row.Board_ID || "").trim();
        const role = isRowDeleted_(row.Status) ? "trash" : "active";
        const cover = normalizeBoardCoverSetting_(row.Board_Cover);
        if (cover !== "auto" && cover !== "none") addRef(cover, role, bid, "");
        const uploads = parseCoverUploadIdList_(row.Board_Cover_File_IDs);
        for (let r = 0; r < uploads.length; r++) addRef(uploads[r], role, bid, "");
    }
    return refs;
}

/** 첨부 폴더(MoaFolio_Files)와 하위 폴더 목록. 점검은 읽기 전용이라 폴더를 새로 만들지 않는다. */
function listDriveAuditFolders_() {
    const rootId = normalizeSheetText_(PropertiesService.getScriptProperties().getProperty("FOLDER_ID"));
    if (!rootId) return { folders: [], note: "첨부 폴더(MoaFolio_Files)가 아직 없어요. 첨부를 한 번도 올리지 않았다면 정상이에요." };
    let root;
    try {
        root = DriveApp.getFolderById(rootId);
    } catch (e) {
        return { folders: [], note: "첨부 폴더(MoaFolio_Files)를 열지 못했어요. 폴더 점검과 고아 파일 찾기는 건너뛰었어요." };
    }
    const folders = [{ folder: root, path: "MoaFolio_Files" }];
    for (let i = 0; i < folders.length && folders.length < 500; i++) {
        try {
            const it = folders[i].folder.getFolders();
            while (it.hasNext()) {
                const sub = it.next();
                let trashed = false;
                try { trashed = sub.isTrashed() === true; } catch (e) {}
                if (trashed) continue;
                folders.push({ folder: sub, path: folders[i].path + "/" + sub.getName() });
            }
        } catch (e) {
            console.warn("첨부 폴더 하위 목록 읽기 실패 (" + folders[i].path + "): ", e);
        }
    }
    return { folders: folders, note: "" };
}

function driveFileUrl_(id) {
    return "https://drive.google.com/file/d/" + encodeURIComponent(id) + "/view";
}

function driveFolderUrl_(id) {
    return "https://drive.google.com/drive/folders/" + encodeURIComponent(id);
}

/**
 * 공유 상태 점검 본체(읽기 전용). options: { cursor, budgetMs, now }
 * 반환: { rows, partial, cursor, checkedFiles, checkedFolders, safeFiles, folderNote }
 * cursor: { phase: "files"|"folders"|"orphans", index, skip, total } — 다음 실행에서 이어 갈 곳.
 */
function runDriveShareAuditInternal_(options) {
    const opts = options || {};
    const now = typeof opts.now === "function" ? opts.now : function () { return Date.now(); };
    const budgetMs = typeof opts.budgetMs === "number" && opts.budgetMs > 0 ? opts.budgetMs : DRIVE_SHARE_AUDIT_BUDGET_MS;
    const startedAt = now();
    const phases = ["files", "folders", "orphans"];
    const cursor = opts.cursor && typeof opts.cursor === "object" ? opts.cursor : null;
    const startPhase = cursor ? Math.max(0, phases.indexOf(String(cursor.phase))) : 0;
    const rows = [];
    let stopped = null;
    let checkedFiles = 0;
    let checkedFolders = 0;
    let safeFiles = 0;
    function outOfTime() { return now() - startedAt >= budgetMs; }
    function startIndexFor(phaseIdx) {
        return cursor && phaseIdx === startPhase ? Math.max(0, Number(cursor.index) || 0) : 0;
    }

    const refs = collectDriveFileRefs_();
    const fileIds = Object.keys(refs).sort();

    // 1) 시트에 적힌 첨부 파일
    if (startPhase <= 0) {
        for (let i = startIndexFor(0); i < fileIds.length; i++) {
            if (outOfTime()) { stopped = { phase: "files", index: i, skip: 0, total: fileIds.length }; break; }
            const id = fileIds[i];
            const ref = refs[id];
            const boardText = ref.boardIds.join(", ");
            const postText = ref.postIds.join(", ");
            const roleText = ref.active ? "활성 글·대표 이미지" : (ref.trash ? "휴지통" : "교체된 옛 첨부");
            let file;
            try {
                file = DriveApp.getFileById(id);
            } catch (e) {
                checkedFiles++;
                rows.push([DRIVE_SHARE_CAT.UNREADABLE, "알 수 없음", "", id, boardText, postText,
                    "파일을 열 수 없어요(이미 지워졌거나 권한이 없음). 시트 쪽: " + roleText, driveFileUrl_(id)]);
                continue;
            }
            checkedFiles++;
            const share = readDriveSharing_(file);
            let name = "";
            try { name = String(file.getName() || ""); } catch (e) {}
            const shareText = describeDriveAccess_(share.access, share.permission);
            const isPublic = isDriveAccessPublic_(share.access) && !share.trashed;
            if (ref.active) {
                const note = share.trashed ? "Drive 휴지통에 들어가 있어 화면에서 안 보일 수 있어요." : "";
                rows.push([DRIVE_SHARE_CAT.ACTIVE, shareText, name, id, boardText, postText, note, driveFileUrl_(id)]);
            } else if (ref.trash && isPublic) {
                rows.push([DRIVE_SHARE_CAT.TRASH_PUBLIC, shareText, name, id, boardText, postText,
                    "MoaFolio 휴지통에 있는 글·프로젝트의 첨부예요. 링크를 아는 사람은 아직 열 수 있어요.", driveFileUrl_(id)]);
            } else if (ref.replaced && isPublic) {
                rows.push([DRIVE_SHARE_CAT.REPLACED_PUBLIC, shareText, name, id, boardText, postText,
                    "글에서 바꾸거나 뺀 옛 첨부예요. 링크를 아는 사람은 아직 열 수 있어요.", driveFileUrl_(id)]);
            } else {
                safeFiles++;
            }
        }
    }

    // 2) 첨부 폴더와 하위 폴더의 공유
    let folderInfo = null;
    if (!stopped && startPhase <= 2) {
        folderInfo = listDriveAuditFolders_();
    }
    if (!stopped && startPhase <= 1 && folderInfo) {
        const folders = folderInfo.folders;
        for (let j = startIndexFor(1); j < folders.length; j++) {
            if (outOfTime()) { stopped = { phase: "folders", index: j, skip: 0, total: folders.length }; break; }
            const entry = folders[j];
            checkedFolders++;
            const share = readDriveSharing_(entry.folder);
            if (isDriveAccessPublic_(share.access)) {
                let fid = "";
                try { fid = String(entry.folder.getId() || ""); } catch (e) {}
                rows.push([DRIVE_SHARE_CAT.FOLDER_PUBLIC, describeDriveAccess_(share.access, share.permission), entry.path, fid, "", "",
                    "폴더 주소를 아는 사람은 폴더 안 파일 목록을 볼 수 있어요.", fid ? driveFolderUrl_(fid) : ""]);
            }
        }
    }

    // 3) 폴더 안에 있지만 시트 어디에도 없는 파일(고아 후보)
    if (!stopped && folderInfo) {
        const folders = folderInfo.folders;
        const startFolder = startIndexFor(2);
        for (let k = startFolder; k < folders.length && !stopped; k++) {
            const skip = (cursor && startPhase === 2 && k === startFolder) ? Math.max(0, Number(cursor.skip) || 0) : 0;
            let it;
            try {
                it = folders[k].folder.getFiles();
            } catch (e) {
                console.warn("첨부 폴더 파일 목록 읽기 실패 (" + folders[k].path + "): ", e);
                continue;
            }
            let n = 0;
            while (it.hasNext()) {
                const file = it.next();
                const pos = n;
                n++;
                if (pos < skip) continue;
                let id = "";
                try { id = String(file.getId() || ""); } catch (e) {}
                if (!id || Object.prototype.hasOwnProperty.call(refs, id)) continue;
                if (outOfTime()) { stopped = { phase: "orphans", index: k, skip: pos, total: folders.length }; break; }
                checkedFiles++;
                const share = readDriveSharing_(file);
                if (share.trashed) continue;
                let name = "";
                try { name = String(file.getName() || ""); } catch (e) {}
                rows.push([DRIVE_SHARE_CAT.ORPHAN, describeDriveAccess_(share.access, share.permission), name, id, "", "",
                    folders[k].path + " 폴더에 있지만 시트 어디에도 없어요. 영구 삭제에 실패했거나 시트를 직접 고친 경우일 수 있어요.",
                    driveFileUrl_(id)]);
            }
        }
    }

    return {
        rows: rows,
        partial: Boolean(stopped),
        cursor: stopped,
        checkedFiles: checkedFiles,
        checkedFolders: checkedFolders,
        safeFiles: safeFiles,
        folderNote: folderInfo ? folderInfo.note : ""
    };
}

function describeDriveAuditCursor_(cursor) {
    if (!cursor) return "-";
    const index = Math.max(0, Number(cursor.index) || 0);
    const total = Math.max(0, Number(cursor.total) || 0);
    if (cursor.phase === "files") return "시트에 적힌 첨부 파일 " + (index + 1) + "/" + total + "번째부터";
    if (cursor.phase === "folders") return "폴더 공유 확인 " + (index + 1) + "/" + total + "번째 폴더부터";
    if (cursor.phase === "orphans") return "고아 파일 찾기 " + (index + 1) + "/" + total + "번째 폴더의 " + (Math.max(0, Number(cursor.skip) || 0) + 1) + "번째 파일부터";
    return "-";
}

/** 지난 보고서 탭의 결과 줄(머리줄 아래)을 읽는다. 이어서 점검할 때 합치는 데 쓴다. */
function readDriveShareReportRows_() {
    const sheet = getSheet_(DRIVE_SHARE_REPORT_SHEET);
    if (!sheet || sheet.getLastRow() < 1) return [];
    const values = sheet.getDataRange().getValues();
    let headerAt = -1;
    for (let i = 0; i < values.length; i++) {
        if (String(values[i][0]) === DRIVE_SHARE_REPORT_HEADER[0] && String(values[i][1]) === DRIVE_SHARE_REPORT_HEADER[1]) {
            headerAt = i;
            break;
        }
    }
    if (headerAt === -1) return [];
    const out = [];
    for (let i = headerAt + 1; i < values.length; i++) {
        const cat = String(values[i][0] || "");
        if (DRIVE_SHARE_CAT_ORDER.indexOf(cat) === -1) continue;
        const row = [];
        for (let c = 0; c < DRIVE_SHARE_REPORT_HEADER.length; c++) {
            row.push(values[i][c] === undefined || values[i][c] === null ? "" : String(values[i][c]));
        }
        out.push(row);
    }
    return out;
}

/** 지난 결과와 이번 결과를 합치고(같은 분류·ID는 이번 것으로) 분류 순서대로 정렬한다. */
function mergeDriveShareRows_(previousRows, newRows) {
    const byKey = {};
    const order = [];
    function put(row) {
        const key = String(row[0]) + "|" + String(row[3]);
        if (!Object.prototype.hasOwnProperty.call(byKey, key)) order.push(key);
        byKey[key] = row;
    }
    (previousRows || []).forEach(put);
    (newRows || []).forEach(put);
    const merged = order.map(function (key, idx) { return { row: byKey[key], idx: idx }; });
    merged.sort(function (a, b) {
        const ca = DRIVE_SHARE_CAT_ORDER.indexOf(String(a.row[0]));
        const cb = DRIVE_SHARE_CAT_ORDER.indexOf(String(b.row[0]));
        return ca !== cb ? ca - cb : a.idx - b.idx;
    });
    return merged.map(function (m) { return m.row; });
}

function formatDriveAuditTime_(date) {
    try {
        return Utilities.formatDate(date, "Asia/Seoul", "yyyy-MM-dd HH:mm");
    } catch (e) {
        return date.toISOString();
    }
}

/** 보고서 탭을 덮어쓴다(요약 → 빈 줄 → 머리줄 → 분류별 결과). */
function writeDriveShareReport_(rows, result, resumed) {
    const ss = getSpreadsheet_();
    const sheet = ss.getSheetByName(DRIVE_SHARE_REPORT_SHEET) || ss.insertSheet(DRIVE_SHARE_REPORT_SHEET);
    const width = DRIVE_SHARE_REPORT_HEADER.length;
    const counts = {};
    DRIVE_SHARE_CAT_ORDER.forEach(function (cat) { counts[cat] = 0; });
    rows.forEach(function (row) { counts[row[0]] = (counts[row[0]] || 0) + 1; });

    const summary = [];
    summary.push(["첨부파일 공유 상태 점검 (읽기 전용)"]);
    summary.push(["점검 시각", formatDriveAuditTime_(new Date()) + (resumed ? " (지난 점검에 이어서)" : "")]);
    summary.push(["상태", result.partial
        ? "일부만 점검 — 시간(약 4분)이 모자라 멈췄어요. 메뉴를 다시 실행하면 이어서 점검해요."
        : "전체 점검 완료"]);
    summary.push(["이어서 할 위치", result.partial ? describeDriveAuditCursor_(result.cursor) : "-"]);
    summary.push(["안내", "이 점검은 공유 설정을 바꾸지 않아요. v1.7.0부터는 글을 지우거나 첨부를 바꾸면 그 첨부의 공유가 꺼지고, 휴지통에서 복구하면 다시 켜져요. '휴지통인데 공개'·'교체된 옛 파일인데 공개'에 나오는 파일은 그 전에 지웠거나 바꾼 것, 또는 공유 끄기가 밀린 것이에요(시트 메뉴 '밀린 첨부파일 공유 정리')."]);
    if (result.folderNote) summary.push(["폴더", result.folderNote]);
    DRIVE_SHARE_CAT_ORDER.forEach(function (cat) { summary.push([cat, counts[cat] + "개"]); });
    summary.push([""]);
    summary.push(DRIVE_SHARE_REPORT_HEADER.slice());

    const matrix = summary.concat(rows).map(function (row) {
        const out = [];
        for (let c = 0; c < width; c++) out.push(sheetSafeText_(row[c]));
        return out;
    });
    sheet.clearContents();
    sheet.getRange(1, 1, matrix.length, width).setValues(matrix);
    try { sheet.setFrozenRows(summary.length); } catch (e) {}
    return { sheet: sheet, counts: counts, headerRow: summary.length };
}

/**
 * [MoaFolio] 메뉴: 첨부파일 공유 상태 점검(읽기 전용).
 * 시트에 적힌 첨부 파일과 MoaFolio_Files 폴더·하위 폴더의 공유 상태를 읽어 Drive_Share_Report 탭에 적는다.
 */
function auditDriveSharingMenu() {
    const ui = requireSheetUi_();
    const props = PropertiesService.getScriptProperties();
    let cursor = null;
    const savedRaw = props.getProperty(DRIVE_SHARE_AUDIT_CURSOR_KEY);
    if (savedRaw) {
        try { cursor = JSON.parse(savedRaw); } catch (e) { cursor = null; }
    }
    if (cursor) {
        const answer = ui.alert(
            "첨부파일 공유 상태 점검",
            "지난번 점검은 시간이 모자라 일부만 했어요.\n\n[예]: 멈춘 곳(" + describeDriveAuditCursor_(cursor) + ")부터 이어서 점검\n[아니요]: 처음부터 다시 점검",
            ui.ButtonSet.YES_NO
        );
        if (answer === ui.Button.NO) {
            cursor = null;
        } else if (answer !== ui.Button.YES) {
            return;
        }
    } else {
        const answer = ui.alert(
            "첨부파일 공유 상태 점검 (읽기 전용)",
            "시트에 적힌 첨부 파일과 MoaFolio_Files 폴더의 공유 상태를 읽어 '" + DRIVE_SHARE_REPORT_SHEET + "' 탭에 적어요.\n공유 설정은 바꾸지 않아요. 파일이 많으면 몇 분 걸릴 수 있어요.",
            ui.ButtonSet.OK_CANCEL
        );
        if (answer !== ui.Button.OK) return;
    }

    const previousRows = cursor ? readDriveShareReportRows_() : [];
    const result = runDriveShareAuditInternal_({ cursor: cursor });
    const rows = mergeDriveShareRows_(previousRows, result.rows);
    const written = writeDriveShareReport_(rows, result, Boolean(cursor));
    if (result.partial) {
        props.setProperty(DRIVE_SHARE_AUDIT_CURSOR_KEY, JSON.stringify(result.cursor));
    } else {
        props.deleteProperty(DRIVE_SHARE_AUDIT_CURSOR_KEY);
    }
    try { getSpreadsheet_().setActiveSheet(written.sheet); } catch (e) {}

    const c = written.counts;
    const lines = [
        "휴지통인데 공개: " + c[DRIVE_SHARE_CAT.TRASH_PUBLIC] + "개",
        "교체된 옛 파일인데 공개: " + c[DRIVE_SHARE_CAT.REPLACED_PUBLIC] + "개",
        "고아 후보: " + c[DRIVE_SHARE_CAT.ORPHAN] + "개",
        "링크 공유가 켜진 폴더: " + c[DRIVE_SHARE_CAT.FOLDER_PUBLIC] + "개",
        "활성: " + c[DRIVE_SHARE_CAT.ACTIVE] + "개"
    ];
    if (result.partial) {
        lines.push("");
        lines.push("시간이 모자라 일부만 점검했어요. 메뉴를 다시 실행하면 이어서 점검해요.");
    }
    lines.push("");
    lines.push("자세한 목록은 '" + DRIVE_SHARE_REPORT_SHEET + "' 탭에 있어요.");
    ui.alert(result.partial ? "일부만 점검했어요" : "점검을 마쳤어요", lines.join("\n"), ui.ButtonSet.OK);
}

function showWebAppUrlMenu() {
    const ui = requireSheetUi_();
    const settings = getAppSettings_();
    if (isCopiedSheet_(settings.Sheet_ID)) {
        ui.alert("복사한 시트예요", "저장된 웹앱 주소는 원래 시트의 것이라 보여 드리지 않아요. [MoaFolio] → [먼저 확인: 이 시트는 복사한 시트예요]를 눌러 주세요. 메뉴에 없으면 시트를 새로고침해 주세요.", ui.ButtonSet.OK);
        return;
    }
    const url = settings.Web_App_URL || "";
    if (!url) {
        ui.alert("안내", "배포된 웹앱 주소가 Settings 시트에 등록되어 있지 않습니다.\n[2단계: 웹앱 배포 안내 (권장)]을 실행해 배포 및 주소 저장을 완료해 주세요.", ui.ButtonSet.OK);
        return;
    }
    showSingleUrlDialog_("웹앱 배포 주소 (운영용)", url, "badge-prod", "운영/배포용", "학생들이 최종 포트폴리오를 작성하고 볼 수 있는 메인 주소입니다.");
}

/**
 * 개별 URL 복사용 모달 다이얼로그 헬퍼
 */
function showSingleUrlDialog_(title, url, badgeClass, badgeText, description) {
    const safeTitle = escapeHtml_(title);
    const safeUrl = escapeHtml_(url);
    const safeBadgeClass = escapeHtml_(badgeClass);
    const safeBadgeText = escapeHtml_(badgeText);
    const safeDescription = escapeHtml_(description).replace(/\n/g, "<br>");
    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          color: #3c4043;
          margin: 0;
          padding: 20px;
          background-color: #ffffff;
        }
        .container {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .header {
          display: flex;
          align-items: center;
          margin-bottom: 12px;
          gap: 8px;
        }
        .header h3 {
          margin: 0;
          font-size: 16px;
          font-weight: 600;
          color: #1a73e8;
        }
        .badge {
          font-size: 10px;
          padding: 2px 8px;
          border-radius: 10px;
          font-weight: 600;
        }
        .badge-prod { background: #e8f5e9; color: #1b5e20; }
        .badge-test { background: #fff3e0; color: #e65100; }
        .description {
          font-size: 12px;
          line-height: 1.5;
          color: #5f6368;
          margin-bottom: 14px;
        }
        .url-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .url-box {
          flex: 1;
          padding: 10px 12px;
          background-color: #f1f3f4;
          border: 1px solid #dadce0;
          border-radius: 6px;
          font-family: monospace;
          font-size: 11px;
          color: #1a73e8;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .btn-copy {
          padding: 10px 16px;
          background-color: #1a73e8;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          font-size: 12px;
          transition: background-color 0.15s;
        }
        .btn-copy:hover {
          background-color: #1557b0;
        }
        .footer {
          margin-top: 20px;
          display: flex;
          justify-content: flex-end;
        }
        .btn-close {
          padding: 8px 16px;
          background-color: transparent;
          color: #5f6368;
          border: 1px solid #dadce0;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          font-size: 12px;
        }
        .btn-close:hover {
          background-color: #f1f3f4;
        }
      </style>
          <style>/* [Q1-17] 시트 대화상자 공통: 어절 줄바꿈, 버튼 40px 이상, 주소 한 줄 */body{word-break:keep-all;overflow-wrap:break-word;}button,.btn,.btn-close,.btn-guided,.copy-btn,.btn-copy,.tab-btn{min-height:40px;}.url-box{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;word-break:normal;}</style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h3>${safeTitle}</h3>
          <span class="badge ${safeBadgeClass}">${safeBadgeText}</span>
        </div>
        <div class="description">${safeDescription}</div>
        <div class="url-row">
          <input type="text" id="urlInput" value="${safeUrl}" readonly class="url-box">
          <button class="btn-copy" onclick="copySingleDialogUrl()">복사</button>
        </div>
        <div class="footer">
          <button class="btn-close" onclick="google.script.host.close()">닫기</button>
        </div>
      </div>
      <script>
        function copySingleDialogUrl() {
          var copyText = document.getElementById("urlInput");
          copyText.select();
          copyText.setSelectionRange(0, 99999);
          document.execCommand("copy");
          
          var btn = document.querySelector(".btn-copy");
          btn.innerText = "복사 완료!";
          btn.style.backgroundColor = "#0f9d58";
          setTimeout(function() {
            btn.innerText = "복사";
            btn.style.backgroundColor = "#1a73e8";
          }, 1500);
        }
      </script>
    </body>
    </html>
    `;
    const htmlOutput = HtmlService.createHtmlOutput(htmlContent)
        .setWidth(450)
        .setHeight(180);
    SpreadsheetApp.getUi().showModalDialog(htmlOutput, title);
}
