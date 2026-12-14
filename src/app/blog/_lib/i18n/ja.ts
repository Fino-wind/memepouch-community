import type { LocalizedGuideData } from "../../_components/LocalizedGuideView";
import type { CashCowSlug } from "./hreflang";

export const JA_GUIDES: Record<CashCowSlug, LocalizedGuideData> = {
  "save-tiktok-gifs-to-imessage": {
    slug: "save-tiktok-gifs-to-imessage",
    href: "/blog/ja/save-tiktok-gifs-to-imessage",
    lang: "ja",
    homeLabel: "ホーム",
    guidesLabel: "ガイド",
    breadcrumbLabel: "TikTokステッカーをiMessageに保存",
    updatedLabel: "更新日: 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "TikTokのステッカー・GIFをiMessageに保存して使う方法（iPhone 2026）",
    headlineLd: "TikTokのコメントステッカーやGIFをiPhoneのiMessageに保存する方法",
    descriptionLd:
      "TikTokのコメントステッカーや動くGIFをiPhoneのiMessageに10秒で保存する方法。自動切り抜きなし・透かしなし・最大50fpsのループGIF対応。",
    imagePath: "/img/full-meme.webp",
    directAnswerBadge: "結論 / 10秒で保存する手順",
    directAnswerLead:
      "TikTokにはiMessageへ直接保存する機能がなく、iOS標準のステッカー作成は強制的に背景を切り抜いて文字まで消してしまいます。MemePouch（iPhone向けiMessageステッカー＆GIF管理アプリ）なら、画像も動くGIFもそのまま保存できます：",
    directAnswerBullets: [
      {
        label: "静止画のTikTokコメントステッカー",
        text: "スクショ → 左下サムネイルでトリミング → 共有 → MemePouch → スクショを削除。写真アプリを散らかさず、文字ごとそのままiMessageキーボードに入ります。",
      },
      {
        label: "動くTikTok GIF・動画クリップ（透かしなし）",
        text: "画面収録で保存（TikTokロゴなし）→ 写真アプリから共有 → MemePouch → 最大10秒にトリミング＆Smart Loop（最大50fps）でそのままiMessage送信。",
      },
    ],
    ctaPrimary: "MemePouchを無料で試す（App Store）",
    ctaMeta: "iPhone・iPad対応 · iOS 16以降 · 透かしなし · 自動切り抜きなし",
    stepsHeading: "TikTokステッカーをiMessageに追加する4ステップ",
    steps: [
      {
        name: "スクショまたは画面収録で取り込む",
        text: "静止画ステッカーはスクリーンショットしてすぐ左下のプレビューで切り抜きます。動くGIFはコントロールセンターの「画面収録」を使うと、TikTokの透かしロゴが入らず綺麗に録れます。",
      },
      {
        name: "共有シートからMemePouchへ送る",
        text: "共有ボタンからMemePouchを選択します。静止画は自動切り抜きされずにフルフレームで即保存され、動画はそのままGIFトリミング画面が開きます。",
      },
      {
        name: "Smart Loopで滑らかなGIFに変換（動画のみ）",
        text: "最大10秒（リアクション用は2〜4秒がおすすめ）を指定します。Smart Loopにより先頭と末尾のフレームを自動マッチングし、最大50fps・10MB以下で自動最適化されます。",
      },
      {
        name: "iMessageのアプリバーからワンタップ送信",
        text: "メッセージを開き、入力欄下のMemePouchから選ぶだけ。送信後は自動でキーボードが閉じるため快適に会話できます。",
      },
    ],
    whyHeading: "iOS標準ステッカー機能ではうまくいかない理由",
    whyParagraphs: [
      "iPhoneの写真アプリで長押しする「ステッカーを追加」は、Appleの被写体切り抜き（VisionKit）が常に強制動作します。そのため、テキスト付きミームやコメント枠の半分が欠けてしまいます。",
      "また、標準機能はLive Photos以外の通常動画を動くステッカーにできません。MemePouchなら元の画角・文字を100%残したまま保存でき、100枚以上貯まってもオンデバイスAI検索（完全オフライン）で一瞬で見つかります。",
    ],
    checkerPromo: "手持ちのPNGやGIFがiMessageの500KB / 10MB制限に収まるか確認したいですか？",
    checkerLinkLabel: "無料のブラウザ計測ツールで確認する",
    faqHeading: "よくある質問",
    faqs: [
      {
        q: "カメラロールをスクショだらけにせずに保存できますか？",
        a: "はい。スクショ直後の編集画面から「共有 → MemePouch」を実行し、右上の「完了 → スクリーンショットを削除」を選べば、写真アプリに一切残らずステッカーだけ保存できます。",
      },
      {
        q: "料金プランはどうなっていますか？",
        a: "広告なし・透かしなしで無料お試しできます。無制限ライブラリは買い切り（ワンタイム購入）または月額・年額サブスクリプションから自由に選べます。",
      },
    ],
    bottomTitle: "お気に入りのTikTokステッカーをiMessageですぐ使える状態に。",
    bottomSubtitle: "無料お試し · 広告なし · 買い切り / サブスク選択可",
    bottomCta: "MemePouchをダウンロード",
  },

  "save-stickers-to-camera-roll": {
    slug: "save-stickers-to-camera-roll",
    href: "/blog/ja/save-stickers-to-camera-roll",
    lang: "ja",
    homeLabel: "ホーム",
    guidesLabel: "ガイド",
    breadcrumbLabel: "ステッカーをカメラロールに保存",
    updatedLabel: "更新日: 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "TikTokステッカーをiPhoneのカメラロールに保存する方法（静止画＆GIF）",
    headlineLd: "TikTokのコメントステッカーや動くGIFをiPhoneの写真アプリ（カメラロール）に保存する方法",
    descriptionLd:
      "保存ボタンがないTikTokステッカーを、iPhoneのカメラロールに高画質画像または本物のループGIFとして保存する手順を解説します。",
    imagePath: "/img/full-meme.webp",
    directAnswerBadge: "結論 / 静止画と動くGIFの保存ルート",
    directAnswerLead:
      "TikTokにはステッカーの保存ボタンがありません。スクショすると動くGIFが止まり、画面収録は重い.MOV動画になってしまいます。MemePouchを使えば、iMessageで即使えるうえ、本物のループGIFとしてカメラロールへ書き出せます：",
    directAnswerBullets: [
      {
        label: "静止画ステッカー",
        text: "スクショ → トリミング → 共有 → MemePouch。写真アプリに残したい時はMemePouch内で長押し →「写真に保存」でロスレス書き出しできます。",
      },
      {
        label: "動くステッカー（本物のGIFファイルをカメラロールへ）",
        text: "画面収録 → 共有 → MemePouchで最大50fpsのループGIFを作成 → アプリ内で長押し →「写真に保存」で標準.GIFファイルとしてカメラロールに入ります。",
      },
    ],
    ctaPrimary: "MemePouchを無料で試す",
    ctaMeta: "本物のGIF書き出し対応 · 透かしなし · iOS 16以降",
    stepsHeading: "動くTikTokステッカーをカメラロールにGIF保存する手順",
    steps: [
      {
        name: "ステッカーを画面収録する",
        text: "TikTokコメント欄の動くステッカーを3〜5秒ほど画面収録します。必要なら写真アプリの編集画面で画面の余白をトリミングします。",
      },
      {
        name: "MemePouchでループGIFへ変換する",
        text: "写真アプリから「共有 → MemePouch」を選び、最大10秒にトリミング。Smart Loopで繋ぎ目の自然な高フレームレートGIF（最大50fps・透かしなし）を作成します。",
      },
      {
        name: "カメラロールへ書き出す",
        text: "保存されたGIFをMemePouch内で長押しし、「写真に保存（Save to Photos）」をタップすると、カメラロールにそのまま使えるGIFファイルが保存されます。",
      },
    ],
    whyHeading: "友達から届いたiMessageステッカーを保存したい場合も",
    whyParagraphs: [
      "iMessageで友達から届いたサードパーティ製・動くステッカーは、iOS標準の「ステッカーに保存」ボタンを押してもフリーズする不具合があります。",
      "MemePouchならiMessageのドロワーを開いた状態でチャット内のステッカーをそのままドラッグ＆ドロップするだけで元画質のまま保存でき、後からカメラロールへの書き出しもワンタップです。",
    ],
    checkerPromo: "書き出したGIFの実際のFPSやファイルサイズ（500KB / 10MB制限）を測りたい方へ：",
    checkerLinkLabel: "無料GIFサイズ・FPSチェッカーを開く",
    faqHeading: "よくある質問",
    faqs: [
      {
        q: "写真に保存したGIFはX（Twitter）やDiscordでも動きますか？",
        a: "はい。標準のループアニメーションGIFファイルとして保存されるため、iMessageだけでなくDiscord、Slack、X、Instagramなどでもそのまま利用できます。",
      },
      {
        q: "プライバシーは安全ですか？画像がサーバーに送られますか？",
        a: "当社サーバーは存在せず、変換もAI検索もすべてiPhone内で完結します（同期が必要な場合のみご自身のApple iCloudを使用）。",
      },
    ],
    bottomTitle: "カメラロールにも、iMessageにも、綺麗なGIFを最短で。",
    bottomSubtitle: "無料お試し · 透かしなし · 買い切り / サブスク対応",
    bottomCta: "MemePouchをダウンロード",
  },

  "trim-video-into-looping-gif-sticker": {
    slug: "trim-video-into-looping-gif-sticker",
    href: "/blog/ja/trim-video-into-looping-gif-sticker",
    lang: "ja",
    homeLabel: "ホーム",
    guidesLabel: "ガイド",
    breadcrumbLabel: "動画を透かしなしGIFに変換",
    updatedLabel: "更新日: 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "iPhoneで動画を透かしなしループGIFに変換する方法（最大50fps）",
    headlineLd: "iPhoneの動画や画面収録を透かしなしで滑らかなループGIF（最大50fps）に変換する方法",
    descriptionLd:
      "iPhoneの動画・画面収録・Live Photosを透かしなしで最大50fpsの滑らかなループGIFに変換。Smart Loop自動つなぎ目補正と10MB自動最適化。",
    imagePath: "/img/video-trim-gif.webp",
    directAnswerBadge: "結論 / 最大50fps・完全オフライン変換",
    directAnswerLead:
      "Web変換サイトはプライベート動画を外部サーバーに送信する必要があり、Appleショートカットではループの繋ぎ目がガタつきます。MemePouchならiPhone本体だけで透かしなし・最大50fpsの滑らかなループGIFが作れます：",
    directAnswerBullets: [
      {
        label: "dHashによるSmart Loop自動補正",
        text: "開始点と終了点の近いフレームを自動検出して違和感のないループを生成。自然なループがない動画は自動でBoomerang（往復再生）にフォールバックします。",
      },
      {
        label: "7段階の自動最適化（50fps → 10fps）",
        text: "iMessageの10MB制限に収まる最高画質（最大50fps / 600px）を自動で選定します。",
      },
    ],
    ctaPrimary: "動画をGIFに変換 — 無料で試す",
    ctaMeta: "端末内完結 · 最大50fps · 透かしなし · HEVC高速読込",
    stepsHeading: "iPhoneで綺麗なループGIFを作る4ステップ",
    steps: [
      {
        name: "動画またはLive Photoを選択",
        text: "MemePouchから選ぶか、写真アプリで「共有 → MemePouch」をタップ。HEVC動画を再エンコードせずネイティブ読み込みするため待ち時間がほとんどありません。",
      },
      {
        name: "使いたいシーンを切り出す（最大10秒）",
        text: "開始・終了スライダーでベストな瞬間（2〜4秒が最適）を指定。短いクリップなら「全体を使用」ボタンでワンタップ指定できます。",
      },
      {
        name: "ループモードを選ぶ",
        text: "初期設定のSmart Loopが最適なつなぎ目を探します。往復させたい動きはBoomerang、そのまま再生はOffも選べます。",
      },
      {
        name: "GIFステッカーを作成して送信・保存",
        text: "作成後は即iMessageキーボードから送れるほか、長押しでカメラロールへのGIF書き出しやWhatsAppアニメーションパック書き出しにも対応します。",
      },
    ],
    whyHeading: "ブラウザ変換ツールよりローカルアプリが有利な理由",
    whyParagraphs: [
      "iPhoneのSafari上で動くWebAssembly変換ツールは高解像度動画でメモリ不足クラッシュを起こしやすく、完成してもiMessageキーボードには入らないため毎回ファイルから探す手間がかかります。",
      "MemePouchはネイティブSwiftエンジンで端末内処理するため高速かつ安全で、作成したGIFはそのままiMessageの引き出しに整理され、オフラインAI検索でいつでも呼び出せます。",
    ],
    checkerPromo: "作成したGIFの正確なFPS・フレーム数・容量をチェックしたい場合は：",
    checkerLinkLabel: "無料GIFサイズ＆FPSチェッカーを使う",
    faqHeading: "よくある質問",
    faqs: [
      {
        q: "なぜ最大50fpsなのですか？",
        a: "GIF89a仕様のフレーム遅延単位は1/100秒であり、iOSやブラウザで安定再生できる最小遅延は2/100秒（20ms）＝正確に50fpsが技術上限だからです。",
      },
      {
        q: "無料お試しでも透かし（ウォーターマーク）は入りませんか？",
        a: "はい、無料お試しでも透かしや広告は一切入りません。無制限利用は買い切りまたはサブスクリプションを選べます。",
      },
    ],
    bottomTitle: "動画や画面収録を、透かしなし50fpsのループGIFへ。",
    bottomSubtitle: "無料お試し · 端末内処理 · 買い切り / サブスク選択可",
    bottomCta: "MemePouchをダウンロード",
  },
};
