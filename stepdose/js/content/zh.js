// Stepdose 홈페이지 문구 — 简体中文(zh-Hans).
// 기계 번역(machine-translated) — 원어민 검수 전. 검수된 문구를 그대로 쓴 키: hero.title·cta.title(스토어 이미지 header),
// features.items.*.title(스토어 이미지 shots[0], 줄바꿈만 뺌). 용어는 앱 로케일(zh)을 따른다.
// 상표 문구(footer.trademark)는 공식 현지어 문구가 없어 영어 원문을 쓴다. 가격은 USD(지역마다 다름 고지).
window.STEPDOSE_HOME = window.STEPDOSE_HOME || {};
window.STEPDOSE_HOME.zh = {
  meta: {
    title: "Stepdose – GLP-1 注射记录：用药、体重与饮食",
    description:
      "记录 GLP-1 注射或口服药、提醒、注射部位、体重、饮食和库存，并带上医生用 PDF 去就诊。这是记录工具，不是医疗建议。",
    ogAlt: "Stepdose 应用界面：下次用药倒计时和体重趋势",
  },
  a11y: { skip: "跳到正文", sections: "页面导航", legal: "法律信息" },
  nav: { features: "功能", how: "使用方法", pricing: "价格", faq: "常见问题", language: "语言", getApp: "获取应用" },
  hero: {
    eyebrow: "GLP-1 注射与口服药记录",
    title: "GLP-1 治疗记录，\n尽在一处",
    sub: "注射或口服药、增量计划、体重、饮食和库存都在一处记录，下一步该做什么不再错过。",
    badgeAlt: "在 App Store 下载",
    playLine: "Android：即将登陆 Google Play",
    note: "免费开始 · 适用于 iPhone · 9 种语言",
  },
  facts: ["绝不更改你的剂量", "记录默认只保存在设备上", "无需注册即可开始", "支持 9 种语言"],
  useCases: {
    title: "为两次用药之间的日子而设计",
    items: ["下次注射是星期几来着？", "上周打在哪个部位了？", "今天蛋白质和水分够了吗？", "下次就诊要问什么？"],
  },
  how: {
    title: "三步即可开始",
    steps: [
      { title: "添加药物", body: "选择你的药物、当前剂量和用药日。列表里没有？可以自己添加。" },
      { title: "随时记录", body: "注射或口服药、体重、饮食和身体感受，轻点几下即可。" },
      { title: "带去就诊", body: "把想问的问题集中在一处，并分享医生用 PDF 报告。" },
    ],
  },
  features: {
    title: "治疗记录所需，尽在一个应用",
    premiumTag: "高级版",
    items: [
      {
        title: "离下次注射还有几天",
        body: "下次用药倒计时、提醒，以及每次计划增量前的预告。Stepdose 绝不更改你的剂量。",
        alt: "首页：距下次注射还有 4 天，本周记录与提醒",
      },
      {
        title: "记录注射只需几秒",
        body: "注射或口服片剂、跳过的用药，以及记住上周部位的部位轮换。",
        alt: "注射记录界面：标出上周部位和下次部位的人体图",
      },
      {
        title: "体重趋势一目了然",
        body: "清晰的趋势图，可设定减重目标或保持范围。",
        alt: "体重界面：标出保持范围的趋势图",
      },
      {
        title: "膳食纤维、水分、饮食每天记录",
        body: "每天的蛋白质、膳食纤维和水分附参考范围，还有快速饮食记录和常吃食物。",
        premium: "拍照估算热量与三大营养素（每天20张）",
        alt: "饮食界面：今天的水分、膳食纤维、饮食与常吃食物",
      },
      {
        title: "下次就诊提前准备好",
        body: "记下就诊时想问的问题，并生成医生用 PDF 报告。免费 3 次，高级版无限次。",
        alt: "就诊准备界面：最近 4 周摘要与想问的问题",
      },
    ],
  },
  more: {
    title: "更多功能",
    items: [
      { title: "药物水平曲线（估算）", body: "查看各次用药如何叠加的参考视图（仅为估算）。" },
      { title: "库存", body: "笔和剩余用药次数。" },
      { title: "症状", body: "记录感受和严重程度。" },
      { title: "学习", body: "部位轮换、常见副作用和增量计划的简短指南。" },
      { title: "小组件", body: "在主屏幕和锁定屏幕查看下次用药。" },
      { title: "Apple 健康", body: "读取体重、步数、睡眠等数据，用于你的报告。" },
    ],
  },
  safety: {
    title: "记录辅助工具，\n不能代替医生",
    calloutTitle: "不是医疗建议",
    callout:
      "Stepdose 不提供诊断、治疗或处方。应用中的增量步骤是根据药品说明书给出的示例，药物水平曲线是估算值。更改剂量前，请务必遵从处方医生的指示并咨询医疗专业人员。",
  },
  privacy: {
    title: "你的记录，由你做主",
    items: [
      "记录默认只保存在你的设备上。",
      "云同步为可选功能，需要登录。",
      "你选择分析的餐食照片仅用于估算，不会保存在我们的服务器上。",
      "我们不会出售你的健康数据。",
      "Stepdose 与任何制药公司均无关联。",
    ],
  },
  pricing: {
    title: "免费开始",
    sub: "免费记录日常用药。升级高级版可查看完整记录、洞察等。",
    free: {
      name: "免费",
      price: "US$0",
      items: ["用药记录、提醒和部位轮换", "药物水平曲线和换药", "体重、饮食、症状和库存", "学习指南", "3 次医生用 PDF 报告"],
    },
    premium: {
      name: "高级版",
      price: "US$4.99/月",
      priceSr: "每月 US$4.99",
      alt: "或 US$25.99/年",
      altSr: "或每年 US$25.99",
      trial: "年度方案 · 新订阅用户可免费试用 7 天",
      lead: "包含免费版全部功能，另有",
      items: [
        "完整记录与趋势",
        "增量洞察与记录规律",
        "无限次医生用 PDF 报告",
        "Apple 健康同步",
        "拍照估算热量与三大营养素（每天20张）",
        "主屏幕与锁定屏幕小组件",
      ],
    },
    notice:
      "价格因地区而异，以 App Store 显示的价格为准。费用将从你的 Apple 账户扣除。除非在当前订阅期结束前至少 24 小时取消，否则订阅将自动续订。你可以随时在 App Store 账户设置中管理或取消订阅。",
  },
  faq: {
    title: "常见问题",
    items: [
      {
        q: "Stepdose 是医疗建议吗？它会更改我的剂量吗？",
        a: "不是。Stepdose 是记录工具。它会提醒你既定的计划，但绝不更改你的剂量。任何更改前请咨询医疗专业人员。",
      },
      {
        q: "可以记录哪些药物？",
        a: "司美格鲁肽、替尔泊肽、利拉鲁肽、度拉糖肽和艾塞那肽，注射或口服片剂均可，也可以自己添加。Stepdose 与任何制药公司均无关联。",
      },
      {
        q: "需要注册账户吗？",
        a: "不需要。可以以访客身份继续使用。使用 Apple 或 Google 登录是可选的，只用于开启云同步。",
      },
      {
        q: "我的数据保存在哪里？",
        a: "默认保存在你的设备上。登录后，你的记录会同步到云端。我们不会出售你的健康数据。",
      },
      {
        q: "有 Android 版本吗？",
        a: "Stepdose 即将登陆 Google Play。目前可在 iPhone 上使用。",
      },
      {
        q: "如何取消订阅或删除账户？",
        a: "可随时在 App Store 账户设置中取消订阅。如需删除账户和已同步的数据，请参阅“删除账户”页面。",
      },
    ],
  },
  cta: {
    title: "GLP-1 治疗记录，\n尽在一处",
    sub: "在 iPhone 上免费开始。",
    link: "在 App Store 下载 →",
    play: "即将登陆 Google Play",
  },
  footer: {
    copy: "© 2026 CodeForge",
    privacy: "隐私政策",
    terms: "使用条款",
    support: "支持",
    delete: "删除账户",
    disclaimer: "Stepdose 是记录工具，不是医疗建议。",
    trademark:
      "Apple, the Apple logo, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries. Google Play and the Google Play logo are trademarks of Google LLC.",
  },
};
