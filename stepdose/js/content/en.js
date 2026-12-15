// Stepdose 홈페이지 문구 — English(정본). index.html의 정적 영어와 같아야 한다(tests/stepdose-landing.mjs가 검사).
// 기준: 설계 문서 §4(en 전문), 스토어 이미지 문구(header·shots).
// "\n"은 CSS white-space: pre-line으로 줄바꿈된다. 문구는 tools/build-stepdose-home.mjs가 이스케이프해 언어별 정적 페이지로 만든다(HTML 금지). 고친 뒤 빌드할 것.
window.STEPDOSE_HOME = window.STEPDOSE_HOME || {};
window.STEPDOSE_HOME.en = {
  meta: {
    title: "Stepdose – GLP-1 Shot Tracker: Doses, Weight & Food",
    description:
      "Log GLP-1 shots or pills, reminders, injection sites, weight, food and supplies, and bring a doctor PDF to visits. A tracking tool, not medical advice.",
    ogAlt: "Stepdose app screens: next dose countdown and weight trend",
  },
  a11y: { skip: "Skip to content", sections: "Sections", legal: "Legal" },
  nav: { features: "Features", how: "How it works", pricing: "Pricing", faq: "FAQ", language: "Language", getApp: "Get the app" },
  hero: {
    eyebrow: "GLP-1 shot & pill tracker",
    title: "Your GLP-1 routine,\nall in one place",
    sub: "Log shots or pills, your step-up schedule, weight, food and supplies — so you always know what's next.",
    badgeAlt: "Download on the App Store",
    playLine: "Android: coming soon on Google Play",
    note: "Free to start · For iPhone · 9 languages",
  },
  facts: [
    "Never changes your dose",
    "Records stay on your device by default",
    "No account needed to start",
    "Available in 9 languages",
  ],
  useCases: {
    title: "Made for the days between doses",
    items: [
      "Which day is my next shot again?",
      "Where did I inject last week?",
      "Did I get enough protein and water today?",
      "What should I ask at my next visit?",
    ],
  },
  how: {
    title: "Three steps to get going",
    steps: [
      { title: "Add your medication", body: "Pick your medication, current dose and dose day. Not on the list? Add your own." },
      { title: "Log as you go", body: "Shots or pills, weight, meals and how you feel, each in a few taps." },
      { title: "Bring it to your visit", body: "Keep your questions in one place and share a doctor PDF report." },
    ],
  },
  features: {
    title: "Everything for your routine, in one app",
    premiumTag: "Premium",
    items: [
      {
        title: "Know when your next shot is due",
        body: "A countdown to your next dose, reminders, and a heads-up before each planned step-up. Stepdose never changes your dose.",
        alt: "Home screen: 4 days until the next injection, with this week's log and reminders",
      },
      {
        title: "Log a shot in seconds",
        body: "Injections or tablets, skipped doses, and site rotation that remembers last week's site.",
        alt: "Log injection screen: body map with last week's site and the next site",
      },
      {
        title: "See your weight trend clearly",
        body: "A clear trend chart, with a goal to lose or a range to maintain.",
        alt: "Weight screen: trend chart with a range to maintain",
      },
      {
        title: "Fiber, water and meals, daily",
        body: "Daily protein, fiber and water with reference ranges, quick meal logs and favorites.",
        premium: "Photo calorie & macro estimates, 20 a day",
        alt: "Food screen: today's water, fiber and meals with favorites",
      },
      {
        title: "Walk into your next visit ready",
        body: "Save questions for your appointment and create a doctor PDF report. 3 free, unlimited with Premium.",
        alt: "Visit prep screen: last 4 weeks summary and questions to ask",
      },
    ],
  },
  more: {
    title: "And more",
    items: [
      { title: "Estimated level curve", body: "A reference view of how your doses stack up (estimate only)." },
      { title: "Supplies", body: "Pens and doses left." },
      { title: "Symptoms", body: "How you feel, with severity." },
      { title: "Learn", body: "Short guides on site rotation, common side effects and step-up schedules." },
      { title: "Widgets", body: "Your next dose on the Home and Lock Screen." },
      { title: "Apple Health", body: "Read weight, steps, sleep and more for your reports." },
    ],
  },
  safety: {
    title: "A tracking aid,\nnot a clinician",
    calloutTitle: "Not medical advice",
    callout:
      "Stepdose does not diagnose, treat or prescribe. Step-up schedules in the app are examples from product labeling, and the level curve is an estimate. Always follow your prescriber and talk to your healthcare provider before changing your dose.",
  },
  privacy: {
    title: "Your records, on your terms",
    items: [
      "Your records stay on your device by default.",
      "Cloud sync is optional and needs sign-in.",
      "Meal photos you choose to analyze are used only for the estimate and aren't stored on our servers.",
      "We don't sell your health data.",
      "Stepdose is not affiliated with any medication maker.",
    ],
  },
  pricing: {
    title: "Start for free",
    sub: "Log your routine for free. Go Premium for full history, insights and more.",
    free: {
      name: "Free",
      price: "US$0",
      items: [
        "Dose log, reminders and site rotation",
        "Level curve and medication switching",
        "Weight, food, symptoms and supplies",
        "Learn guides",
        "3 doctor PDF reports",
      ],
    },
    premium: {
      name: "Premium",
      price: "US$4.99/mo",
      priceSr: "US$4.99 per month",
      alt: "or US$25.99/yr",
      altSr: "or US$25.99 per year",
      trial: "Annual plan · 7-day free trial for new subscribers",
      lead: "Everything in Free, plus",
      items: [
        "Full history & trends",
        "Step-up insights & log patterns",
        "Unlimited doctor PDF reports",
        "Apple Health sync",
        "Photo calorie & macro estimates (20 a day)",
        "Home & Lock Screen widgets",
      ],
    },
    notice:
      "Prices vary by region; the price shown in the App Store applies. Payment is charged to your Apple Account. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period. Manage or cancel anytime in your App Store account settings.",
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      {
        q: "Is Stepdose medical advice? Does it change my dose?",
        a: "No. Stepdose is a tracking tool. It reminds you of your planned schedule but never changes your dose. Talk to your healthcare provider before any change.",
      },
      {
        q: "Which medications can I log?",
        a: "Semaglutide, tirzepatide, liraglutide, dulaglutide and exenatide, as injections or tablets, or add your own. Stepdose is not affiliated with any medication maker.",
      },
      {
        q: "Do I need an account?",
        a: "No. Continue as a guest. Signing in with Apple or Google is optional and only turns on cloud sync.",
      },
      {
        q: "Where is my data stored?",
        a: "On your device by default. If you sign in, your records sync to the cloud. We don't sell your health data.",
      },
      {
        q: "Is there an Android version?",
        a: "Stepdose is coming soon on Google Play. It's available on iPhone now.",
      },
      {
        q: "How do I cancel or delete my account?",
        a: "Cancel anytime in your App Store account settings. To delete your account and synced data, see Delete account.",
      },
    ],
  },
  cta: {
    title: "Your GLP-1 routine,\nall in one place",
    sub: "Free to start on iPhone.",
    link: "Download on the App Store →",
    play: "Coming soon on Google Play",
  },
  footer: {
    copy: "© 2026 CodeForge",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    support: "Support",
    delete: "Delete account",
    disclaimer: "Stepdose is a tracking tool, not medical advice.",
    trademark:
      "Apple, the Apple logo, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries. Google Play and the Google Play logo are trademarks of Google LLC.",
  },
};
