// Spot Stapler 랜딩 페이지 문구(8개 언어). landing.js가 data-i18n 경로로 읽어 textContent로 넣는다.
// "\n"은 CSS white-space: pre-line으로 줄바꿈된다. HTML을 넣지 않는다.
// 기준: spot-stapler docs/marketing/landing-plan.md(ko·en 전문), docs/screenshots/copy/*.json(헤드라인·기능 제목),
// docs/store-metadata/*.json·src/i18n/locales/*.ts(용어·말투).
window.SPOT_STAPLER_LANDING = {
  ko: {
    meta: {
      title: "SpotStapler — 도착하면 챙길 일을 알려줘요",
      description:
        "장소를 저장해 두면 그곳에 도착할 때 할 일을 알려주는 위치 기반 할 일 알림 앱. 앱을 꺼 둬도 괜찮아요. 장소 1곳은 무료예요.",
      ogLocale: "ko_KR",
    },
    nav: { features: "기능", how: "사용법", pricing: "가격", faq: "자주 묻는 질문", getApp: "앱 받기", language: "언어" },
    hero: {
      eyebrow: "위치 기반 할 일 알림",
      title: "도착하면\n챙길 일을 알려줘요",
      sub: "장소를 저장해 두면 그곳에 도착할 때 할 일을 알려줘요. 앱을 꺼 둬도 괜찮아요.",
      badgeAlt: "App Store에서 다운로드하기",
      note: "무료로 시작 · iPhone용",
    },
    facts: ["앱을 꺼도 도착 알림", "장소 1곳 무료", "감지 반경 100·200·500m", "8개 언어 지원"],
    useCases: {
      title: "이럴 때 좋아요",
      items: [
        "마트에 도착하면 장보기 목록 확인",
        "회사에 도착하면 제출할 서류 챙기기",
        "집에 오면 택배 확인",
        "약국에 가면 처방약 받기",
      ],
    },
    how: {
      title: "세 단계면 끝",
      steps: [
        { title: "장소 고르기", body: "주소를 검색하거나 지도에 핀을 꽂아요." },
        { title: "할 일 적기", body: "알림 제목과 내용을 적어요." },
        { title: "도착하면 알림", body: "그 장소에 가면 자동으로 알려줘요." },
      ],
    },
    features: {
      title: "필요한 순간에, 필요한 곳에서",
      premiumTag: "구독",
      items: [
        {
          title: "자주 가는 곳을\n한눈에",
          body: "저장한 장소를 목록으로 보고 스위치로 켜고 꺼요. 지금 있는 곳은 「여기서 알림」 한 번으로 저장해요.",
          alt: "앱 화면: 저장한 장소 알림 목록",
        },
        {
          title: "지도에서 콕,\n장소만 저장하면 끝",
          body: "검색하거나 지도에서 바로 위치를 골라요.",
          alt: "앱 화면: 지도에서 위치 추가",
        },
        {
          title: "도착하면 앱을 꺼도\n알림이 와요",
          body: "백그라운드에서도 도착을 감지해요. 위치 접근을 「항상」으로 두면 돼요.",
          alt: "잠금 화면에 온 도착 알림",
        },
        {
          title: "챙길 일은\n체크리스트로",
          body: "장소마다 할 일을 붙이면 알림에 남은 할 일까지 보여줘요.",
          alt: "앱 화면: 장소별 체크리스트",
        },
        {
          title: "도착할 때도,\n떠날 때도 알려줘요",
          body: "집을 나설 때 우산·열쇠 챙기라고 알려줘요.",
          alt: "앱 화면: 떠날 때 알림 설정",
        },
      ],
    },
    pricing: {
      title: "무료로 시작하세요",
      sub: "장소 1곳은 계속 무료예요. 더 필요하면 구독으로 늘려요.",
      free: {
        name: "무료",
        price: "₩0",
        items: [
          "장소 1곳 도착 알림",
          "「여기서 알림」으로 현재 위치 저장",
          "매번 또는 한 번만 알림",
          "감지 반경 100·200·500m",
          "할 일을 텍스트로 공유",
          "Apple·Google 계정 연결로 복원(선택)",
        ],
      },
      premium: {
        name: "프리미엄",
        price: "월 ₩3,300",
        alt: "또는 연 ₩23,500",
        trial: "연간 구독 · 신규 구독자 7일 무료",
        lead: "무료 기능 전부, 그리고",
        items: ["장소 무제한", "떠날 때 알림", "장소별 체크리스트", "장소별 방문 기록과 통계"],
      },
      notice:
        "가격은 지역에 따라 다를 수 있으며, App Store에 표시된 금액이 우선해요. 기간이 끝나기 24시간 전까지 해지하지 않으면 자동으로 갱신되고, App Store 계정 설정에서 언제든 관리·해지할 수 있어요.",
    },
    faq: {
      title: "자주 묻는 질문",
      items: [
        {
          q: "앱을 꺼 둬도 알림이 오나요?",
          a: "네. 위치 접근을 「항상」으로 허용하면 앱을 닫아도 도착을 감지해 알려줘요.",
        },
        {
          q: "무료로 어디까지 쓸 수 있나요?",
          a: "장소 1곳의 도착 알림을 무료로 쓸 수 있어요. 「한 번만」 알림을 완료하면 그 칸은 다시 비어요.",
        },
        {
          q: "방문 기록에 내 위치가 남나요?",
          a: "방문 기록에는 언제, 어떤 알림이 울렸는지만 남고 좌표나 주소는 저장하지 않아요.",
        },
        {
          q: "휴대폰을 바꾸면요?",
          a: "설정에서 Apple 또는 Google 계정을 연결해 두면 새 기기에서 알림을 복원할 수 있어요(선택 사항).",
        },
        { q: "구독은 어떻게 해지하나요?", a: "App Store 계정 설정의 구독에서 언제든 해지할 수 있어요." },
      ],
    },
    cta: { title: "다음에 갈 곳,\n지금 저장해 두세요", sub: "장소 1곳은 무료예요.", link: "App Store에서 받기 →" },
    footer: {
      privacy: "개인정보처리방침",
      terms: "이용약관",
      support: "고객지원",
      trademark: "Apple, Apple 로고, App Store는 미국 및 기타 국가에 등록된 Apple Inc.의 상표입니다.",
    },
  },

  en: {
    meta: {
      title: "SpotStapler — Get there. Get reminded.",
      description:
        "Save a place and get a reminder of what to do the moment you arrive — even when the app is closed. Your first place is free.",
      ogLocale: "en_US",
    },
    nav: { features: "Features", how: "How it works", pricing: "Pricing", faq: "FAQ", getApp: "Get the app", language: "Language" },
    hero: {
      eyebrow: "Location-based reminders",
      title: "Get there.\nGet reminded.",
      sub: "Save a place and get a reminder of what to do the moment you arrive — even when the app is closed.",
      badgeAlt: "Download on the App Store",
      note: "Free to start · For iPhone",
    },
    facts: ["Alerts even when the app is closed", "1 place free", "100, 200 or 500 m radius", "Available in 8 languages"],
    useCases: {
      title: "Made for moments like these",
      items: [
        "Check your shopping list at the store",
        "Hand in documents when you get to work",
        "Check for packages when you get home",
        "Pick up your prescription at the pharmacy",
      ],
    },
    how: {
      title: "Three steps, that's it",
      steps: [
        { title: "Pick a place", body: "Search an address or drop a pin on the map." },
        { title: "Write the reminder", body: "Add a title and what to remember." },
        { title: "Get reminded", body: "Arrive and the alert shows up automatically." },
      ],
    },
    features: {
      title: "The right reminder, in the right place",
      premiumTag: "Premium",
      items: [
        {
          title: "All your places, in one list",
          body: 'See saved spots at a glance and switch them on or off. Save where you are with one tap on "Alert here".',
          alt: "App screen: list of saved place reminders",
        },
        {
          title: "Just drop a pin and save",
          body: "Add a location by search or right on the map.",
          alt: "App screen: adding a location on the map",
        },
        {
          title: "Get alerted even if the app is closed",
          body: 'Arrivals are detected in the background. Just set location access to "Always".',
          alt: "Arrival alert on the lock screen",
        },
        {
          title: "A checklist for every place",
          body: "Attach to-dos to a place and the alert shows what's left.",
          alt: "App screen: checklists for each place",
        },
        {
          title: "Alerts when you arrive or leave",
          body: "A nudge to grab your umbrella and keys on the way out.",
          alt: "App screen: setting an alert for when you leave",
        },
      ],
    },
    pricing: {
      title: "Start for free",
      sub: "One place stays free. Subscribe when you need more.",
      free: {
        name: "Free",
        price: "US$0",
        items: [
          "Arrival alerts for 1 place",
          'Save where you are with "Alert here"',
          "Remind every time or just once",
          "100, 200 or 500 m radius",
          "Share to-dos as text",
          "Restore with Apple or Google (optional)",
        ],
      },
      premium: {
        name: "Premium",
        price: "US$1.99/mo",
        alt: "or US$13.99/yr",
        trial: "Annual plan · 7-day free trial for new subscribers",
        lead: "Everything in Free, plus",
        items: ["Unlimited places", "Alerts when you leave", "Checklists for every place", "Visit history and stats for each place"],
      },
      notice:
        "Prices may vary by region; the price shown in the App Store applies. Subscriptions renew automatically unless canceled at least 24 hours before the period ends. Manage or cancel anytime in your App Store account settings.",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "Will I get alerts if the app is closed?",
          a: 'Yes. Allow location access "Always" and arrivals are detected even when the app is closed.',
        },
        {
          q: "What's included for free?",
          a: 'Arrival alerts for one place. When you complete a "just once" reminder, that slot frees up again.',
        },
        {
          q: "Does visit history store my location?",
          a: "It keeps only when an alert went off and the result — never coordinates or addresses.",
        },
        {
          q: "What if I change phones?",
          a: "Link your Apple or Google account in Settings to restore your reminders on a new device (optional).",
        },
        { q: "How do I cancel?", a: "Anytime from Subscriptions in your App Store account settings." },
      ],
    },
    cta: { title: "Save your next stop\nright now", sub: "Your first place is free.", link: "Get it on the App Store →" },
    footer: {
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      support: "Support",
      trademark: "Apple, the Apple logo, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.",
    },
  },

  ja: {
    meta: {
      title: "SpotStapler — 着いたら、やることをお知らせ",
      description:
        "場所を保存しておくと、そこに着いたときにやることをお知らせする位置情報リマインダーアプリ。アプリを閉じていても大丈夫。1か所は無料です。",
      ogLocale: "ja_JP",
    },
    nav: { features: "機能", how: "使い方", pricing: "料金", faq: "よくある質問", getApp: "アプリを入手", language: "言語" },
    hero: {
      eyebrow: "位置情報リマインダー",
      title: "着いたら、\nやることをお知らせ",
      sub: "場所を保存しておくと、そこに着いたときにやることをお知らせします。アプリを閉じていても大丈夫です。",
      badgeAlt: "App Storeからダウンロード",
      note: "無料で始める · iPhone用",
    },
    facts: ["アプリを閉じても到着を通知", "1か所は無料", "検知半径 100・200・500m", "8言語に対応"],
    useCases: {
      title: "こんなときに便利",
      items: [
        "スーパーに着いたら買い物リストを確認",
        "会社に着いたら提出書類を忘れずに",
        "家に帰ったら荷物をチェック",
        "薬局に行ったら処方薬を受け取る",
      ],
    },
    how: {
      title: "3ステップで完了",
      steps: [
        { title: "場所を選ぶ", body: "住所を検索するか、地図にピンを立てます。" },
        { title: "やることを書く", body: "通知のタイトルと内容を入力します。" },
        { title: "着いたら通知", body: "その場所に着くと自動でお知らせします。" },
      ],
    },
    features: {
      title: "必要なときに、必要な場所で",
      premiumTag: "購読",
      items: [
        {
          title: "よく行く場所を\nひと目で",
          body: "保存した場所をリストで確認し、スイッチでオン・オフを切り替えます。今いる場所は「ここで通知」をタップするだけで保存できます。",
          alt: "アプリ画面：保存した場所の通知リスト",
        },
        {
          title: "地図でタップ、\n保存するだけ",
          body: "検索でも地図からでも、すぐに位置を選べます。",
          alt: "アプリ画面：地図で場所を追加",
        },
        {
          title: "アプリを閉じても\n通知が届く",
          body: "バックグラウンドでも到着を検知します。位置情報へのアクセスを「常に許可」にするだけです。",
          alt: "ロック画面に届いた到着通知",
        },
        {
          title: "やることは\nチェックリストで",
          body: "場所ごとにやることを登録すると、通知に残りのやることまで表示します。",
          alt: "アプリ画面：場所ごとのチェックリスト",
        },
        {
          title: "着いたときも\n離れるときも通知",
          body: "家を出るときに、傘や鍵を忘れないようお知らせします。",
          alt: "アプリ画面：離れるときの通知設定",
        },
      ],
    },
    pricing: {
      title: "無料で始めましょう",
      sub: "1か所はずっと無料。もっと必要になったら購読で増やせます。",
      free: {
        name: "無料",
        price: "¥0",
        items: [
          "1か所の到着通知",
          "「ここで通知」で現在地を保存",
          "毎回または1回だけ通知",
          "検知半径 100・200・500m",
          "やることをテキストで共有",
          "Apple・Googleアカウント連携で復元（任意）",
        ],
      },
      premium: {
        name: "プレミアム",
        price: "月額 ¥300",
        alt: "または年額 ¥2,100",
        trial: "年額プラン · 新規購読者は7日間無料",
        lead: "無料の機能すべてに加えて",
        items: ["場所を無制限に登録", "離れるときの通知", "場所ごとのチェックリスト", "場所ごとの訪問履歴と統計"],
      },
      notice:
        "価格は地域によって異なる場合があり、App Storeに表示される金額が優先されます。期間終了の24時間前までに解約しない限り自動更新され、App Storeのアカウント設定からいつでも管理・解約できます。",
    },
    faq: {
      title: "よくある質問",
      items: [
        {
          q: "アプリを閉じていても通知は届きますか？",
          a: "はい。位置情報へのアクセスを「常に許可」にすると、アプリを閉じていても到着を検知してお知らせします。",
        },
        {
          q: "無料でどこまで使えますか？",
          a: "1か所の到着通知を無料で使えます。「1回だけ」の通知を完了すると、その枠はまた空きます。",
        },
        {
          q: "訪問履歴に位置情報は残りますか？",
          a: "訪問履歴に残るのは、いつどの通知が鳴ったかとその結果だけです。座標や住所は保存しません。",
        },
        {
          q: "機種変更したらどうなりますか？",
          a: "設定でAppleまたはGoogleアカウントを連携しておくと、新しい端末で通知を復元できます（任意）。",
        },
        {
          q: "購読はどうやって解約しますか？",
          a: "App Storeのアカウント設定の「サブスクリプション」からいつでも解約できます。",
        },
      ],
    },
    cta: { title: "次に行く場所を、\n今すぐ保存", sub: "1か所は無料です。", link: "App Storeで入手 →" },
    footer: {
      privacy: "プライバシーポリシー",
      terms: "利用規約",
      support: "サポート",
      trademark: "Apple、Appleのロゴ、App Storeは、米国および他の国々で登録されたApple Inc.の商標です。",
    },
  },

  es: {
    meta: {
      title: "SpotStapler — Llegas y te lo recuerda",
      description:
        "Guarda un lugar y recibe un aviso de lo que tienes que hacer en cuanto llegues, incluso con la app cerrada. Tu primer lugar es gratis.",
      ogLocale: "es_ES",
    },
    nav: {
      features: "Funciones",
      how: "Cómo funciona",
      pricing: "Precios",
      faq: "Preguntas frecuentes",
      getApp: "Descargar",
      language: "Idioma",
    },
    hero: {
      eyebrow: "Recordatorios por ubicación",
      title: "Llegas y te\nlo recuerda",
      sub: "Guarda un lugar y recibe un aviso de lo que tienes que hacer en cuanto llegues, incluso con la app cerrada.",
      badgeAlt: "Descárgalo en el App Store",
      note: "Gratis para empezar · Para iPhone",
    },
    facts: ["Avisos aunque cierres la app", "1 lugar gratis", "Radio de 100, 200 o 500 m", "Disponible en 8 idiomas"],
    useCases: {
      title: "Ideal para momentos como estos",
      items: [
        "Revisa tu lista de la compra al llegar al súper",
        "Entrega documentos al llegar al trabajo",
        "Mira si hay paquetes al llegar a casa",
        "Recoge tu receta en la farmacia",
      ],
    },
    how: {
      title: "Tres pasos y listo",
      steps: [
        { title: "Elige un lugar", body: "Busca una dirección o marca un punto en el mapa." },
        { title: "Escribe el recordatorio", body: "Añade un título y lo que no debes olvidar." },
        { title: "Recibe el aviso", body: "Al llegar, el aviso aparece automáticamente." },
      ],
    },
    features: {
      title: "El aviso justo, en el lugar justo",
      premiumTag: "Suscripción",
      items: [
        {
          title: "Tus lugares,\nen una lista",
          body: "Ve tus lugares guardados de un vistazo y actívalos o desactívalos con un interruptor. Guarda dónde estás con un toque en «Avisar aquí».",
          alt: "Pantalla de la app: lista de avisos de lugares guardados",
        },
        {
          title: "Marca en el mapa\ny listo",
          body: "Añade un lugar buscándolo o directamente en el mapa.",
          alt: "Pantalla de la app: añadir un lugar en el mapa",
        },
        {
          title: "Recibe avisos\naunque cierres la app",
          body: "Las llegadas se detectan en segundo plano. Solo tienes que poner el acceso a la ubicación en «Siempre».",
          alt: "Aviso de llegada en la pantalla de bloqueo",
        },
        {
          title: "Una lista de tareas\npara cada lugar",
          body: "Añade tareas a un lugar y el aviso te muestra lo que falta.",
          alt: "Pantalla de la app: listas de tareas por lugar",
        },
        {
          title: "Avisos al llegar\ny también al salir",
          body: "Te recuerda llevarte el paraguas y las llaves al salir de casa.",
          alt: "Pantalla de la app: configurar un aviso al salir",
        },
      ],
    },
    pricing: {
      title: "Empieza gratis",
      sub: "Un lugar es gratis para siempre. Suscríbete cuando necesites más.",
      free: {
        name: "Gratis",
        price: "US$0",
        items: [
          "Avisos al llegar para 1 lugar",
          "Guarda dónde estás con «Avisar aquí»",
          "Avisos siempre o solo una vez",
          "Radio de 100, 200 o 500 m",
          "Comparte tareas como texto",
          "Restaura con Apple o Google (opcional)",
        ],
      },
      premium: {
        name: "Premium",
        price: "US$1.99/mes",
        alt: "o US$13.99/año",
        trial: "Plan anual · 7 días gratis para nuevos suscriptores",
        lead: "Todo lo del plan gratis, y además",
        items: ["Lugares ilimitados", "Avisos al salir", "Listas de tareas para cada lugar", "Historial de visitas y estadísticas de cada lugar"],
      },
      notice:
        "Los precios pueden variar según la región; prevalece el importe que se muestra en el App Store. La suscripción se renueva automáticamente salvo que la canceles al menos 24 horas antes del fin del periodo. Puedes gestionarla o cancelarla cuando quieras en los ajustes de tu cuenta de App Store.",
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿Recibo avisos si cierro la app?",
          a: "Sí. Permite el acceso a la ubicación «Siempre» y las llegadas se detectan aunque la app esté cerrada.",
        },
        {
          q: "¿Qué incluye la versión gratis?",
          a: "Avisos al llegar para un lugar. Cuando completas un aviso de «Solo una vez», ese espacio vuelve a quedar libre.",
        },
        {
          q: "¿El historial de visitas guarda mi ubicación?",
          a: "Solo guarda cuándo sonó un aviso y el resultado, nunca coordenadas ni direcciones.",
        },
        {
          q: "¿Y si cambio de teléfono?",
          a: "Vincula tu cuenta de Apple o Google en Ajustes para restaurar tus avisos en un dispositivo nuevo (opcional).",
        },
        {
          q: "¿Cómo cancelo la suscripción?",
          a: "Cuando quieras, desde Suscripciones en los ajustes de tu cuenta de App Store.",
        },
      ],
    },
    cta: { title: "Guarda ahora\ntu próximo destino", sub: "Tu primer lugar es gratis.", link: "Descárgala en el App Store →" },
    footer: {
      privacy: "Política de privacidad",
      terms: "Condiciones de uso",
      support: "Soporte",
      trademark: "Apple, el logotipo de Apple y App Store son marcas comerciales de Apple Inc., registradas en EE. UU. y otros países.",
    },
  },

  zh: {
    meta: {
      title: "SpotStapler — 到了地方就提醒你",
      description: "保存地点后，到达那里时就会提醒你要做的事，关掉应用也没关系。1 个地点免费。",
      ogLocale: "zh_CN",
    },
    nav: { features: "功能", how: "使用方法", pricing: "价格", faq: "常见问题", getApp: "获取应用", language: "语言" },
    hero: {
      eyebrow: "基于位置的待办提醒",
      title: "到了地方\n就提醒你",
      sub: "保存地点后，到达那里时就会提醒你要做的事。关掉应用也没关系。",
      badgeAlt: "在 App Store 下载",
      note: "免费开始 · 适用于 iPhone",
    },
    facts: ["关掉应用也能收到到达提醒", "1 个地点免费", "检测半径 100/200/500 米", "支持 8 种语言"],
    useCases: {
      title: "这些时候正好用得上",
      items: ["到了超市，查看购物清单", "到了公司，带上要交的文件", "回到家，看看快递到了没", "到了药店，取处方药"],
    },
    how: {
      title: "三步就搞定",
      steps: [
        { title: "选择地点", body: "搜索地址，或在地图上放置图钉。" },
        { title: "写下提醒", body: "输入提醒的标题和内容。" },
        { title: "到达即提醒", body: "到达该地点时会自动提醒你。" },
      ],
    },
    features: {
      title: "在需要的时刻，需要的地方",
      premiumTag: "订阅",
      items: [
        {
          title: "常去的地点\n一目了然",
          body: "用列表查看已保存的地点，用开关随时启用或关闭。点一下“在此提醒”就能保存当前位置。",
          alt: "应用画面：已保存地点的提醒列表",
        },
        {
          title: "地图上一点，\n保存即可",
          body: "搜索或直接在地图上选择位置。",
          alt: "应用画面：在地图上添加位置",
        },
        {
          title: "关掉应用\n也能收到提醒",
          body: "在后台也能检测到达。只需把位置权限设为“始终允许”。",
          alt: "锁定屏幕上的到达提醒",
        },
        {
          title: "要做的事\n列成清单",
          body: "为每个地点添加待办，提醒中会显示还剩哪些没做。",
          alt: "应用画面：每个地点的清单",
        },
        {
          title: "到达时提醒\n离开时也提醒",
          body: "出门时提醒你别忘了带伞和钥匙。",
          alt: "应用画面：设置离开时提醒",
        },
      ],
    },
    pricing: {
      title: "免费开始",
      sub: "1 个地点一直免费，需要更多时再订阅。",
      free: {
        name: "免费",
        price: "¥0",
        items: [
          "1 个地点的到达提醒",
          "用“在此提醒”保存当前位置",
          "每次提醒或仅提醒一次",
          "检测半径 100/200/500 米",
          "以文字分享待办",
          "关联 Apple 或 Google 账号以恢复（可选）",
        ],
      },
      premium: {
        name: "高级版",
        price: "每月 ¥15",
        alt: "或每年 ¥108",
        trial: "年度订阅 · 新订阅用户免费试用 7 天",
        lead: "包含全部免费功能，另外还有",
        items: ["无限添加地点", "离开时提醒", "每个地点的清单", "每个地点的到访记录与统计"],
      },
      notice:
        "价格可能因地区而异，以 App Store 显示的金额为准。除非在当前周期结束前至少 24 小时取消，否则订阅将自动续订。你可以随时在 App Store 账户设置中管理或取消订阅。",
    },
    faq: {
      title: "常见问题",
      items: [
        { q: "关掉应用也能收到提醒吗？", a: "可以。把位置权限设为“始终允许”，即使关闭应用也能检测到达并提醒你。" },
        {
          q: "免费可以用到什么程度？",
          a: "可以免费使用 1 个地点的到达提醒。完成“仅一次”提醒后，这个名额会重新空出来。",
        },
        { q: "到访记录会保存我的位置吗？", a: "到访记录只保存提醒何时响起及其结果，不保存坐标或地址。" },
        { q: "换手机怎么办？", a: "在设置中关联 Apple 或 Google 账号，就能在新设备上恢复提醒（可选）。" },
        { q: "如何取消订阅？", a: "随时可以在 App Store 账户设置的“订阅”中取消。" },
      ],
    },
    cta: { title: "下一个要去的地方，\n现在就保存", sub: "1 个地点免费。", link: "在 App Store 下载 →" },
    footer: {
      privacy: "隐私政策",
      terms: "使用条款",
      support: "支持",
      trademark: "Apple、Apple 标志和 App Store 是 Apple Inc. 在美国和其他国家/地区注册的商标。",
    },
  },

  "zh-Hant": {
    meta: {
      title: "SpotStapler — 到了地點就提醒你",
      description: "只要儲存地點，抵達的那一刻就會提醒你該做什麼，關閉 App 也沒問題。1 個地點免費。",
      ogLocale: "zh_TW",
    },
    nav: { features: "功能", how: "使用方式", pricing: "價格", faq: "常見問題", getApp: "下載 App", language: "語言" },
    hero: {
      eyebrow: "依位置提醒待辦",
      title: "到了地點\n就提醒你",
      sub: "只要儲存地點，抵達的那一刻就會提醒你該做什麼。關閉 App 也沒問題。",
      badgeAlt: "在 App Store 下載",
      note: "免費開始 · 適用於 iPhone",
    },
    facts: ["關閉 App 也有抵達提醒", "1 個地點免費", "偵測範圍 100／200／500 公尺", "支援 8 種語言"],
    useCases: {
      title: "適合這些時候",
      items: ["到了超市，查看購物清單", "到了公司，交出要繳的文件", "回到家，看看包裹到了沒", "到了藥局，領取處方藥"],
    },
    how: {
      title: "三個步驟就完成",
      steps: [
        { title: "選擇地點", body: "搜尋地址，或在地圖上放置圖釘。" },
        { title: "寫下提醒", body: "輸入提醒的標題與內容。" },
        { title: "抵達就提醒", body: "抵達該地點時，會自動提醒你。" },
      ],
    },
    features: {
      title: "在對的時刻、對的地點提醒你",
      premiumTag: "訂閱",
      items: [
        {
          title: "常去的地點\n一目了然",
          body: "用清單查看已儲存的地點，用開關隨時開啟或關閉。點一下「在此提醒」就能儲存目前位置。",
          alt: "App 畫面：已儲存地點的提醒清單",
        },
        {
          title: "地圖上點一下\n儲存就好",
          body: "搜尋或直接在地圖上選擇地點。",
          alt: "App 畫面：在地圖上新增地點",
        },
        {
          title: "關掉 App\n也會提醒你",
          body: "在背景也能偵測抵達。只要將位置權限設為「永遠」即可。",
          alt: "鎖定畫面上的抵達提醒",
        },
        {
          title: "每個地點\n都有待辦清單",
          body: "為每個地點加上待辦，提醒裡會顯示還剩哪些沒做。",
          alt: "App 畫面：每個地點的清單",
        },
        {
          title: "抵達時提醒\n離開時也提醒",
          body: "出門時提醒你別忘了雨傘和鑰匙。",
          alt: "App 畫面：設定離開時提醒",
        },
      ],
    },
    pricing: {
      title: "免費開始使用",
      sub: "1 個地點永遠免費，需要更多時再訂閱。",
      free: {
        name: "免費",
        price: "NT$0",
        items: [
          "1 個地點的抵達提醒",
          "用「在此提醒」儲存目前位置",
          "每次提醒，或僅提醒一次",
          "偵測範圍 100／200／500 公尺",
          "以文字分享待辦",
          "連結 Apple 或 Google 帳號以復原（選用）",
        ],
      },
      premium: {
        name: "進階版",
        price: "每月 NT$60",
        alt: "或每年 NT$430",
        trial: "年訂閱 · 新訂閱者免費試用 7 天",
        lead: "包含所有免費功能，再加上",
        items: ["地點數量無上限", "離開時也提醒", "每個地點的清單", "每個地點的到訪記錄與統計"],
      },
      notice:
        "價格可能因地區而異，以 App Store 顯示的金額為準。若未在本期結束前至少 24 小時取消，訂閱將自動續訂。你可以隨時在 App Store 的帳號設定中管理或取消訂閱。",
    },
    faq: {
      title: "常見問題",
      items: [
        { q: "關閉 App 也會收到提醒嗎？", a: "會。將位置權限設為「永遠」，即使關閉 App 也能偵測抵達並提醒你。" },
        {
          q: "免費可以用到什麼程度？",
          a: "可免費使用 1 個地點的抵達提醒。完成「僅一次」的提醒後，該名額會再空出來。",
        },
        { q: "到訪記錄會留下我的位置嗎？", a: "到訪記錄只會留下提醒響起的時間與結果，不會儲存座標或地址。" },
        { q: "換手機怎麼辦？", a: "在設定中連結 Apple 或 Google 帳號，就能在新裝置上復原提醒（選用）。" },
        { q: "要怎麼取消訂閱？", a: "隨時可在 App Store 帳號設定的「訂閱項目」中取消。" },
      ],
    },
    cta: { title: "下一個要去的地方，\n現在就儲存起來", sub: "1 個地點免費。", link: "在 App Store 下載 →" },
    footer: {
      privacy: "隱私權政策",
      terms: "使用條款",
      support: "客服支援",
      trademark: "Apple、Apple 標誌和 App Store 是 Apple Inc. 在美國及其他國家和地區註冊的商標。",
    },
  },

  de: {
    meta: {
      title: "SpotStapler — Ankommen. Erinnert werden.",
      description:
        "Speichere einen Ort und du wirst bei der Ankunft daran erinnert, was zu tun ist – auch wenn die App geschlossen ist. Ein Ort ist kostenlos.",
      ogLocale: "de_DE",
    },
    nav: { features: "Funktionen", how: "So geht's", pricing: "Preise", faq: "FAQ", getApp: "App laden", language: "Sprache" },
    hero: {
      eyebrow: "Ortsbasierte Erinnerungen",
      title: "Ankommen.\nErinnert werden.",
      sub: "Speichere einen Ort und du wirst bei der Ankunft daran erinnert, was zu tun ist – auch wenn die App geschlossen ist.",
      badgeAlt: "Laden im App Store",
      note: "Kostenlos starten · Für iPhone",
    },
    facts: ["Erinnerung auch bei geschlossener App", "1 Ort kostenlos", "Radius 100, 200 oder 500 m", "In 8 Sprachen verfügbar"],
    useCases: {
      title: "Ideal für Momente wie diese",
      items: [
        "Einkaufsliste prüfen, wenn du im Supermarkt ankommst",
        "Unterlagen abgeben, wenn du ins Büro kommst",
        "Nach Paketen sehen, wenn du nach Hause kommst",
        "Rezept einlösen, wenn du in der Apotheke bist",
      ],
    },
    how: {
      title: "Drei Schritte, fertig",
      steps: [
        { title: "Ort wählen", body: "Suche eine Adresse oder setze einen Pin auf der Karte." },
        { title: "Erinnerung schreiben", body: "Gib Titel und Text der Erinnerung ein." },
        { title: "Erinnert werden", body: "Du kommst an und die Erinnerung erscheint automatisch." },
      ],
    },
    features: {
      title: "Die richtige Erinnerung am richtigen Ort",
      premiumTag: "Abo",
      items: [
        {
          title: "Alle deine Orte\nauf einen Blick",
          body: "Sieh deine gespeicherten Orte als Liste und schalte sie per Schalter ein oder aus. Mit „Hier erinnern“ speicherst du deinen aktuellen Standort mit einem Tipp.",
          alt: "App-Bildschirm: Liste der Erinnerungen für gespeicherte Orte",
        },
        {
          title: "Pin setzen,\nspeichern, fertig",
          body: "Füge einen Ort per Suche oder direkt auf der Karte hinzu.",
          alt: "App-Bildschirm: Ort auf der Karte hinzufügen",
        },
        {
          title: "Erinnerung auch bei\ngeschlossener App",
          body: "Deine Ankunft wird im Hintergrund erkannt. Stelle dafür den Standortzugriff auf „Immer“.",
          alt: "Ankunftserinnerung auf dem Sperrbildschirm",
        },
        {
          title: "Eine Checkliste\nfür jeden Ort",
          body: "Hänge Aufgaben an einen Ort und die Erinnerung zeigt dir, was noch offen ist.",
          alt: "App-Bildschirm: Checklisten für jeden Ort",
        },
        {
          title: "Bei Ankunft und\nbeim Verlassen",
          body: "Ein Hinweis, Schirm und Schlüssel mitzunehmen, wenn du das Haus verlässt.",
          alt: "App-Bildschirm: Erinnerung beim Verlassen einstellen",
        },
      ],
    },
    pricing: {
      title: "Kostenlos starten",
      sub: "Ein Ort bleibt kostenlos. Schließ ein Abo ab, wenn du mehr brauchst.",
      free: {
        name: "Kostenlos",
        price: "0 €",
        items: [
          "Erinnerung bei Ankunft für 1 Ort",
          "Mit „Hier erinnern“ den aktuellen Standort speichern",
          "Jedes Mal oder nur einmal erinnern",
          "Radius 100, 200 oder 500 m",
          "Aufgaben als Text teilen",
          "Wiederherstellen mit Apple oder Google (optional)",
        ],
      },
      premium: {
        name: "Premium",
        price: "1,99 € / Monat",
        alt: "oder 14,00 € / Jahr",
        trial: "Jahresabo · 7 Tage gratis für neue Abonnenten",
        lead: "Alles aus Kostenlos, plus",
        items: ["Unbegrenzt viele Orte", "Erinnerungen beim Verlassen", "Checklisten für jeden Ort", "Besuchsverlauf und Statistik für jeden Ort"],
      },
      notice:
        "Preise können je nach Region abweichen; maßgeblich ist der im App Store angezeigte Betrag. Das Abo verlängert sich automatisch, wenn es nicht mindestens 24 Stunden vor Ablauf des Zeitraums gekündigt wird. Du kannst es jederzeit in den Account-Einstellungen im App Store verwalten oder kündigen.",
    },
    faq: {
      title: "Häufige Fragen",
      items: [
        {
          q: "Werde ich auch bei geschlossener App erinnert?",
          a: "Ja. Erlaube den Standortzugriff „Immer“, dann wird deine Ankunft auch bei geschlossener App erkannt.",
        },
        {
          q: "Was ist kostenlos enthalten?",
          a: "Erinnerungen bei der Ankunft für einen Ort. Wenn du eine „Nur einmal“-Erinnerung erledigst, wird der Platz wieder frei.",
        },
        {
          q: "Speichert der Besuchsverlauf meinen Standort?",
          a: "Er speichert nur, wann eine Erinnerung ausgelöst wurde und mit welchem Ergebnis – niemals Koordinaten oder Adressen.",
        },
        {
          q: "Was ist, wenn ich mein Handy wechsle?",
          a: "Verknüpfe in den Einstellungen dein Apple- oder Google-Konto, um deine Erinnerungen auf einem neuen Gerät wiederherzustellen (optional).",
        },
        { q: "Wie kündige ich das Abo?", a: "Jederzeit unter „Abonnements“ in den Account-Einstellungen im App Store." },
      ],
    },
    cta: { title: "Speichere jetzt\ndein nächstes Ziel", sub: "Dein erster Ort ist kostenlos.", link: "Im App Store laden →" },
    footer: {
      privacy: "Datenschutzerklärung",
      terms: "Nutzungsbedingungen",
      support: "Support",
      trademark: "Apple, das Apple Logo und App Store sind Marken der Apple Inc., die in den USA und weiteren Ländern eingetragen sind.",
    },
  },

  fr: {
    meta: {
      title: "SpotStapler — À l’arrivée, le bon rappel.",
      description:
        "Enregistrez un lieu et recevez un rappel de ce que vous avez à faire dès votre arrivée, même quand l’app est fermée. Votre premier lieu est gratuit.",
      ogLocale: "fr_FR",
    },
    nav: {
      features: "Fonctions",
      how: "Mode d’emploi",
      pricing: "Tarifs",
      faq: "FAQ",
      getApp: "Télécharger",
      language: "Langue",
    },
    hero: {
      eyebrow: "Rappels selon le lieu",
      title: "À l’arrivée,\nle bon rappel.",
      sub: "Enregistrez un lieu et recevez un rappel de ce que vous avez à faire dès votre arrivée, même quand l’app est fermée.",
      badgeAlt: "Télécharger dans l’App Store",
      note: "Gratuit pour commencer · Pour iPhone",
    },
    facts: ["Rappels même app fermée", "1 lieu gratuit", "Rayon de 100, 200 ou 500 m", "Disponible en 8 langues"],
    useCases: {
      title: "Pratique dans ces moments-là",
      items: [
        "Voir votre liste de courses en arrivant au supermarché",
        "Déposer un document en arrivant au bureau",
        "Vérifier les colis en rentrant à la maison",
        "Récupérer vos médicaments à la pharmacie",
      ],
    },
    how: {
      title: "Trois étapes, c’est tout",
      steps: [
        { title: "Choisissez un lieu", body: "Cherchez une adresse ou placez un repère sur la carte." },
        { title: "Écrivez le rappel", body: "Saisissez un titre et ce qu’il ne faut pas oublier." },
        { title: "Recevez le rappel", body: "À votre arrivée, le rappel s’affiche automatiquement." },
      ],
    },
    features: {
      title: "Le bon rappel, au bon endroit",
      premiumTag: "Abonnement",
      items: [
        {
          title: "Tous vos lieux\nen un coup d’œil",
          body: "Retrouvez vos lieux enregistrés en liste et activez-les ou désactivez-les d’un geste. Enregistrez votre position actuelle d’une touche avec « Rappel ici ».",
          alt: "Écran de l’app : liste des rappels des lieux enregistrés",
        },
        {
          title: "Placez un repère,\nc’est enregistré",
          body: "Ajoutez un lieu par recherche ou directement sur la carte.",
          alt: "Écran de l’app : ajout d’un lieu sur la carte",
        },
        {
          title: "Un rappel même\nappli fermée",
          body: "Votre arrivée est détectée en arrière-plan. Il suffit de régler l’accès à la position sur « Toujours ».",
          alt: "Rappel d’arrivée sur l’écran verrouillé",
        },
        {
          title: "Une liste\npour chaque lieu",
          body: "Associez des tâches à un lieu : le rappel vous montre ce qu’il reste à faire.",
          alt: "Écran de l’app : listes de chaque lieu",
        },
        {
          title: "À l’arrivée\ncomme au départ",
          body: "Un rappel pour prendre parapluie et clés en quittant la maison.",
          alt: "Écran de l’app : réglage d’un rappel au départ",
        },
      ],
    },
    pricing: {
      title: "Commencez gratuitement",
      sub: "Un lieu reste gratuit. Abonnez-vous quand il vous en faut plus.",
      free: {
        name: "Gratuit",
        price: "0 €",
        items: [
          "Rappel à l’arrivée pour 1 lieu",
          "Position actuelle enregistrée avec « Rappel ici »",
          "Rappels à chaque fois ou une seule fois",
          "Rayon de 100, 200 ou 500 m",
          "Partage de vos tâches sous forme de texte",
          "Restauration via Apple ou Google (facultatif)",
        ],
      },
      premium: {
        name: "Premium",
        price: "1,99 € / mois",
        alt: "ou 14,00 € / an",
        trial: "Abonnement annuel · 7 jours gratuits pour les nouveaux abonnés",
        lead: "Tout ce qui est gratuit, et en plus",
        items: ["Lieux illimités", "Rappels au départ", "Listes pour chaque lieu", "Historique et statistiques de chaque lieu"],
      },
      notice:
        "Les prix peuvent varier selon la région ; le montant affiché dans l’App Store fait foi. L’abonnement se renouvelle automatiquement, sauf résiliation au moins 24 heures avant la fin de la période en cours. Vous pouvez le gérer ou le résilier à tout moment dans les réglages de votre compte App Store.",
    },
    faq: {
      title: "Questions fréquentes",
      items: [
        {
          q: "Recevrai-je des rappels si l’app est fermée ?",
          a: "Oui. Autorisez l’accès à la position « Toujours » et votre arrivée sera détectée même quand l’app est fermée.",
        },
        {
          q: "Qu’est-ce qui est gratuit ?",
          a: "Les rappels à l’arrivée pour un lieu. Quand vous terminez un rappel « Une seule fois », la place se libère.",
        },
        {
          q: "L’historique des visites enregistre-t-il ma position ?",
          a: "Il conserve uniquement le moment où un rappel s’est déclenché et le résultat, jamais de coordonnées ni d’adresses.",
        },
        {
          q: "Et si je change de téléphone ?",
          a: "Associez votre compte Apple ou Google dans les Réglages pour retrouver vos rappels sur un nouvel appareil (facultatif).",
        },
        {
          q: "Comment résilier l’abonnement ?",
          a: "À tout moment, dans Abonnements, depuis les réglages de votre compte App Store.",
        },
      ],
    },
    cta: {
      title: "Enregistrez dès maintenant\nvotre prochaine étape",
      sub: "Votre premier lieu est gratuit.",
      link: "Télécharger dans l’App Store →",
    },
    footer: {
      privacy: "Politique de confidentialité",
      terms: "Conditions d’utilisation",
      support: "Assistance",
      trademark: "Apple, le logo Apple et App Store sont des marques d’Apple Inc., déposées aux États-Unis et dans d’autres pays.",
    },
  },
};
