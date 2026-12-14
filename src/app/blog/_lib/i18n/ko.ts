import type { LocalizedGuideData } from "../../_components/LocalizedGuideView";
import type { CashCowSlug } from "./hreflang";

export const KO_GUIDES: Record<CashCowSlug, LocalizedGuideData> = {
  "save-tiktok-gifs-to-imessage": {
    slug: "save-tiktok-gifs-to-imessage",
    href: "/blog/ko/save-tiktok-gifs-to-imessage",
    lang: "ko",
    homeLabel: "홈",
    guidesLabel: "가이드",
    breadcrumbLabel: "틱톡 스티커 아이메시지 저장",
    updatedLabel: "업데이트: 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "아이폰 틱톡 스티커·GIF 아이메시지 저장 방법 (2026)",
    headlineLd: "아이폰에서 틱톡 댓글 스티커와 움직이는 GIF를 아이메시지에 저장하는 방법",
    descriptionLd:
      "틱톡 댓글 스티커나 움직이는 GIF를 자동 누끼 없이, 워터마크 없이 10초 만에 아이메시지 스티커로 저장하는 방법 (최대 50fps, MemePouch).",
    imagePath: "/img/full-meme.webp",
    directAnswerBadge: "빠른 답변 / 10초 저장 방법",
    directAnswerLead:
      "틱톡에는 아이메시지로 스티커를 바로 보내는 기능이 없고, 아이폰 기본 스티커 기능은 자동으로 배경을 따면서 밈 텍스트까지 잘라버립니다. MemePouch(iPhone·iPad용 아이메시지 스티커·GIF 보관함)를 쓰면 원본 그대로 저장할 수 있습니다:",
    directAnswerBullets: [
      {
        label: "정지 틱톡 댓글 스티커",
        text: "스크린샷 → 왼쪽 아래 썸네일에서 자르기 → 공유 → MemePouch → 스크린샷 삭제. 사진첩을 어지럽히지 않고 글자와 배경까지 그대로 아이메시지에 들어갑니다.",
      },
      {
        label: "움직이는 틱톡 GIF·영상 (워터마크 없이)",
        text: "아이폰 화면 기록(틱톡 아이디 워터마크 없음) → 사진 앱에서 공유 → MemePouch → 최대 10초 구간 선택 + Smart Loop(최대 50fps)로 바로 아이메시지 전송.",
      },
    ],
    ctaPrimary: "MemePouch 무료로 체험하기",
    ctaMeta: "iPhone · iPad · iOS 16+ · 워터마크 없음 · 자동 누끼 없음",
    stepsHeading: "틱톡 스티커를 아이메시지에 넣는 4단계",
    steps: [
      {
        name: "스크린샷 또는 화면 기록으로 캡처하기",
        text: "정지된 틱톡 댓글 밈은 스크린샷 후 미리보기에서 바로 자릅니다. 움직이는 스티커나 움짤은 제어 센터의 화면 기록을 쓰면 틱톡 워터마크 없이 깔끔하게 담깁니다.",
      },
      {
        name: "공유 시트에서 MemePouch로 바로 보내기",
        text: "공유 버튼 → MemePouch를 누르면 끝입니다. 정지 이미지는 자동 누끼 없이 원본 프레임 그대로 저장되고, 동영상은 바로 GIF 편집 화면으로 열립니다.",
      },
      {
        name: "Smart Loop로 자연스러운 반복 움짤 만들기",
        text: "최대 10초(리액션은 2~4초 추천)로 구간을 잡으세요. Smart Loop가 시작과 끝 프레임을 자동 매칭해 끊김 없이 최대 50fps·10MB 이하로 최적화합니다.",
      },
      {
        name: "아이메시지 앱 서랍에서 원탭 전송",
        text: "메시지 앱에서 MemePouch 아이콘을 눌러 스티커를 선택하면 키보드가 자동으로 접혀 바로 보낼 수 있습니다. 정지 스티커는 말풍선 위에 붙이기도 가능합니다.",
      },
    ],
    whyHeading: "아이폰 기본 스티커 추가 기능이 밈에 안 맞는 이유",
    whyParagraphs: [
      "아이폰 사진 앱에서 길게 눌러 '스티커 추가'를 실행하면 Apple의 피사체 분리(VisionKit)가 무조건 작동하며 끌 수 있는 설정이 없습니다. 그래서 자막이 들어간 밈이나 틱톡 댓글 캡처는 글자가 잘려 나가기 일쑤입니다.",
      "또한 기본 기능은 일반 동영상을 움직이는 스티커로 만들 수 없습니다. MemePouch는 원본 화면을 100% 보존하고, 스티커가 100개 이상 쌓여도 완전 오프라인 온디바이스 AI 검색으로 기분이나 텍스트만 입력해 바로 찾을 수 있습니다.",
    ],
    checkerPromo: "보유한 PNG나 GIF가 아이메시지 500KB / 10MB 제한에 맞는지 궁금하신가요?",
    checkerLinkLabel: "무료 브라우저 GIF 용량·FPS 검사기 열기",
    faqHeading: "자주 묻는 질문",
    faqs: [
      {
        q: "스크린샷을 사진첩에 남기지 않고 저장할 수 있나요?",
        a: "네. 스크린샷 직후 왼쪽 아래 미리보기에서 자르기 → 공유 → MemePouch를 누른 뒤 '완료 → 스크린샷 삭제'를 선택하면 사진첩에는 아무것도 남지 않습니다.",
      },
      {
        q: "요금제는 어떻게 되나요?",
        a: "광고와 워터마크 없이 무료 체험이 가능합니다. 무제한 보관은 1회 영구 결제 또는 월간/연간 구독 중 원하는 방식을 선택할 수 있습니다.",
      },
    ],
    bottomTitle: "틱톡에서 찾은 레전드 밈, 이제 아이메시지에서 바로 꺼내 쓰세요.",
    bottomSubtitle: "무료 체험 · 광고 없음 · 1회 결제 또는 구독 선택",
    bottomCta: "MemePouch 다운로드",
  },

  "save-stickers-to-camera-roll": {
    slug: "save-stickers-to-camera-roll",
    href: "/blog/ko/save-stickers-to-camera-roll",
    lang: "ko",
    homeLabel: "홈",
    guidesLabel: "가이드",
    breadcrumbLabel: "틱톡 스티커 사진첩 저장",
    updatedLabel: "업데이트: 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "틱톡 스티커 아이폰 사진첩(카메라 롤) 저장 방법 (이미지·GIF)",
    headlineLd: "틱톡 댓글 스티커와 움직이는 움짤을 아이폰 사진첩에 저장하는 방법",
    descriptionLd:
      "저장 버튼이 없는 틱톡 스티커를 아이폰 사진첩에 선명한 사진 또는 진짜 반복 GIF 파일로 저장하는 방법을 안내합니다. 워터마크 없이 50fps 지원.",
    imagePath: "/img/full-meme.webp",
    directAnswerBadge: "빠른 답변 / 정지 이미지 vs 진짜 GIF 저장",
    directAnswerLead:
      "틱톡에는 댓글 스티커 저장 버튼이 없습니다. 스크린샷을 찍으면 움직이는 스티커가 멈춰버리고, 화면 기록은 무거운 .MOV 영상으로만 남습니다. MemePouch로 변환하면 아이메시지 사용은 물론 진짜 .GIF 파일로 사진첩에도 저장할 수 있습니다:",
    directAnswerBullets: [
      {
        label: "정지 스티커",
        text: "스크린샷 → 자르기 → 공유 → MemePouch (사진첩에도 깔끔하게 남기려면 앱 안에서 길게 누르기 → 사진에 저장).",
      },
      {
        label: "움직이는 스티커 (진짜 .GIF 파일로 사진첩 저장)",
        text: "틱톡 화면 기록 → 공유 → MemePouch에서 최대 50fps 반복 GIF 생성 → 앱 안에서 길게 누르기 → 사진에 저장(Save to Photos).",
      },
    ],
    ctaPrimary: "MemePouch 무료로 시작하기",
    ctaMeta: "사진첩 진짜 GIF 내보내기 · 워터마크 없음 · iOS 16+",
    stepsHeading: "움직이는 틱톡 스티커를 사진첩에 GIF로 저장하기",
    steps: [
      {
        name: "틱톡 댓글 스티커 화면 기록하기",
        text: "제어 센터에서 화면 기록을 켜고 움직이는 스티커를 3~5초 정도 녹화하세요. 테두리를 깔끔하게 정리하려면 사진 앱 편집에서 화면만 살짝 크롭하면 됩니다.",
      },
      {
        name: "MemePouch에서 워터마크 없는 반복 GIF로 변환",
        text: "사진 앱에서 공유 → MemePouch를 눌러 최대 10초 구간을 자릅니다. Smart Loop가 매끄러운 반복 지점을 찾아 최대 50fps GIF로 만들어 줍니다.",
      },
      {
        name: "사진첩(카메라 롤)으로 내보내기",
        text: "MemePouch 앱에서 생성된 GIF를 길게 눌러 '사진에 저장(Save to Photos)'을 탭하면, 인스타그램·디스코드·X·아이메시지 어디서나 쓸 수 있는 표준 GIF 파일이 저장됩니다.",
      },
    ],
    whyHeading: "친구가 아이메시지로 보낸 스티커를 사진첩에 저장하고 싶을 때도",
    whyParagraphs: [
      "아이메시지에서 친구가 보낸 서드파티 스티커나 움직이는 스티커는 Apple 기본 '스티커에 저장' 버튼을 눌러도 멈추는 iOS 버그가 있습니다.",
      "아이메시지 아래 서랍에서 MemePouch를 연 상태로 채팅창 스티커를 길게 눌러 그대로 드래그해 넣으면 애니메이션 원본 그대로 저장되며, 앱에서 '사진에 저장'으로 카메라 롤에도 바로 꺼낼 수 있습니다.",
    ],
    checkerPromo: "저장한 GIF의 실제 FPS와 용량(아이메시지 500KB / 10MB 기준)을 확인해 보세요:",
    checkerLinkLabel: "무료 GIF 용량·FPS 검사기 열기",
    faqHeading: "자주 묻는 질문",
    faqs: [
      {
        q: "사진첩에 저장한 GIF는 디스코드나 X에서도 움직이나요?",
        a: "네. 무한 반복 헤더가 포함된 표준 애니메이션 .GIF 파일로 저장되므로 사진 앱, 디스코드, 슬랙, X, 아이메시지 모두에서 정상 재생됩니다.",
      },
      {
        q: "내 사진이나 영상이 외부 서버로 업로드되나요?",
        a: "아니요. MemePouch는 사용자 파일을 수집하는 자체 서버가 없으며 모든 변환과 AI 검색이 100% 아이폰 기기 안에서 로컬로 처리됩니다.",
      },
    ],
    bottomTitle: "사진첩에도, 아이메시지에도 깔끔한 GIF를 10초 만에.",
    bottomSubtitle: "무료 체험 · 광고 없음 · 1회 결제 또는 구독 선택",
    bottomCta: "MemePouch 다운로드",
  },

  "trim-video-into-looping-gif-sticker": {
    slug: "trim-video-into-looping-gif-sticker",
    href: "/blog/ko/trim-video-into-looping-gif-sticker",
    lang: "ko",
    homeLabel: "홈",
    guidesLabel: "가이드",
    breadcrumbLabel: "동영상 워터마크 없이 GIF 변환",
    updatedLabel: "업데이트: 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "아이폰 동영상 워터마크 없이 GIF 변환 방법 (최대 50fps)",
    headlineLd: "아이폰 동영상과 화면 기록을 워터마크 없이 부드러운 50fps 루프 GIF로 변환하는 방법",
    descriptionLd:
      "아이폰 동영상·화면 기록·Live Photo를 워터마크 없이 최대 50fps 반복 GIF로 변환하세요. Smart Loop 자동 이음새 보정과 아이메시지 10MB 자동 최적화.",
    imagePath: "/img/video-trim-gif.webp",
    directAnswerBadge: "빠른 답변 / 최대 50fps · 100% 기기 내 변환",
    directAnswerLead:
      "웹 변환 사이트는 개인 영상을 외부 서버에 올려야 하고, Apple 단축어는 시작과 끝이 뚝 끊깁니다. MemePouch를 쓰면 아이폰에서 100% 오프라인으로 워터마크 없는 최대 50fps 루프 GIF를 만들 수 있습니다:",
    directAnswerBullets: [
      {
        label: "dHash 기반 Smart Loop 자동 보정",
        text: "지각 해시(dHash)로 가장 자연스럽게 이어지는 프레임을 자동 탐색하며, 자연 반복이 어려운 클립은 Boomerang(앞뒤 반복) 모드로 부드럽게 전환합니다.",
      },
      {
        label: "7단계 자동 용량 최적화 (50fps → 10fps)",
        text: "아이메시지 10MB 첨부 한도 안에서 가장 선명한 화질(최대 50fps / 600px)을 자동으로 선택합니다.",
      },
    ],
    ctaPrimary: "동영상 GIF 변환 — 무료로 체험",
    ctaMeta: "100% 기기 내 처리 · 최대 50fps · 워터마크 없음",
    stepsHeading: "아이폰에서 끊김 없는 루프 GIF 만드는 4단계",
    steps: [
      {
        name: "동영상 또는 Live Photo 불러오기",
        text: "MemePouch에서 영상을 고르거나 사진 앱에서 '공유 → MemePouch'를 누르세요. HEVC 영상을 재인코딩 없이 네이티브로 바로 읽어 대기 시간이 거의 없습니다.",
      },
      {
        name: "원하는 구간 자르기 (최대 10초)",
        text: "시작/종료 슬라이더로 핵심 장면(2~4초 추천)을 잡거나, 짧은 영상이면 '전체 클립 사용' 버튼으로 한 번에 선택하세요.",
      },
      {
        name: "반복 모드 선택 (Smart Loop / Boomerang / Off)",
        text: "기본값인 Smart Loop가 가장 자연스러운 이음새를 찾아줍니다. 왕복 연출은 Boomerang, 원본 그대로는 Off를 선택할 수 있습니다.",
      },
      {
        name: "아이메시지 전송 또는 사진첩 내보내기",
        text: "GIF 생성을 누르면 즉시 아이메시지 키보드에 등록되며, 길게 눌러 사진첩 저장이나 무료 WhatsApp 움직이는 스티커 팩 내보내기도 가능합니다.",
      },
    ],
    whyHeading: "웹 변환기 대신 로컬 iOS 앱이 유리한 이유",
    whyParagraphs: [
      "모바일 Safari에서 돌아가는 웹 변환 도구는 고화질 화면 기록에서 메모리 한도로 자주 튕기고, 저장 후에도 다운로드 폴더나 사진첩을 일일이 뒤져야 합니다.",
      "MemePouch는 iPhone 네이티브 엔진으로 빠르게 변환하며, 만든 GIF가 개인 아이메시지 보관함에 차곡차곡 쌓여 오프라인 AI 검색으로 언제든 1초 만에 꺼낼 수 있습니다.",
    ],
    checkerPromo: "이미 만든 GIF의 실제 FPS와 아이메시지 전송 가능 용량을 확인하고 싶다면:",
    checkerLinkLabel: "무료 GIF FPS·용량 검사기 사용하기",
    faqHeading: "자주 묻는 질문",
    faqs: [
      {
        q: "무료 체험에서도 워터마크가 없나요?",
        a: "네, 무료 체험과 유료 버전 모두 워터마크와 광고가 전혀 없습니다. 무제한 보관은 1회 영구 결제 또는 월간/연간 구독 중 선택할 수 있습니다.",
      },
      {
        q: "Live Photo도 GIF로 바꿀 수 있나요?",
        a: "네. iCloud에만 올라가 있는 Live Photo까지 자동으로 불러와 Apple 자동 누끼 없이 원본 전체 화면 GIF로 변환해 줍니다.",
      },
    ],
    bottomTitle: "동영상과 화면 기록을 워터마크 없는 50fps 루프 GIF로.",
    bottomSubtitle: "무료 체험 · 100% 기기 내 변환 · 1회 결제 또는 구독",
    bottomCta: "MemePouch 다운로드",
  },
};
