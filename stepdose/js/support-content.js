window.STEPDOSE_LEGAL = window.STEPDOSE_LEGAL || {};
window.STEPDOSE_LEGAL.support = {
  ko: {
    pageTitle: "고객 지원 — Stepdose",
    docLabel: "고객 지원",
    navLabel: "고객 지원",
    html: `
      <h1>Stepdose 고객 지원</h1>
      <p class="intro"><strong>Stepdose</strong>는 GLP-1 약물의 투여를 기록하고, 증량 일정을 따라가며, 증상과 체중을 남기고, 진료 시 공유할 리포트를 만들 수 있는 <strong>기록 도구</strong>입니다. 이용 중 궁금한 점이나 문제가 있으면 언제든 문의해 주세요.</p>
      <p class="notice"><strong>의학적 조언이 아닙니다.</strong> 앱이 보여주는 증량 제안과 추정 곡선은 참고용이며, 용량 변경을 포함한 모든 의학적 결정은 반드시 의료진과 상의하세요.</p>
      <hr class="divider" />
      <h2>문의하기</h2>
      <p>아래 이메일로 문의하시면 최대한 빠르게 답변드리겠습니다.</p>
      <ul class="contact-list">
        <li>운영 주체: CodeForge</li>
        <li>이메일: <a href="mailto:admin@getcodeforge.dev">admin@getcodeforge.dev</a></li>
      </ul>
      <p class="note">문의 시 사용 중인 기기(예: iPhone 15, Galaxy S24)와 OS 버전, 문제 상황을 함께 적어주시면 더 빠른 해결에 도움이 됩니다. <strong>건강 관련 개인 기록은 문의 메일에 포함하지 않으셔도 됩니다.</strong></p>
      <h2>자주 묻는 질문</h2>
      <h3>앱이 제 용량을 바꾸나요?</h3>
      <p>아니요. Stepdose는 <strong>용량을 자동으로 바꾸지 않습니다.</strong> 앱에 표시되는 증량 사다리는 공개된 표준 일정을 근거로 한 예시이며, 실제 용량 변경은 반드시 의료진과 확인하셔야 합니다.</p>
      <h3>알림이 오지 않아요.</h3>
      <p>복용·증량 알림은 기기 운영체제(iOS/Android)의 로컬 알림 기능에 의존합니다. 다음을 확인해 주세요.</p>
      <ul>
        <li>앱의 <strong>알림 권한</strong>이 켜져 있는지</li>
        <li>기기가 방해 금지 / 집중 모드가 아닌지</li>
        <li>배터리 최적화·절전 모드에서 앱이 제한되어 있지 않은지</li>
        <li>앱 내 리마인더 설정이 켜져 있고 시간이 올바른지</li>
      </ul>
      <p><strong>중요한 복약 일정은 별도의 수단으로도 관리해 주세요.</strong> 회사는 알림의 적시성을 보장하지 않습니다.</p>
      <h3>기록한 데이터는 어디에 저장되나요?</h3>
      <p>모든 기록은 기본적으로 <strong>기기 내부에 저장</strong>됩니다. 로그인하지 않고 <strong>게스트로 사용하면 데이터가 서버로 전송되지 않습니다.</strong> Google 또는 Apple로 로그인하면 여러 기기 간 클라우드 동기화가 켜집니다.</p>
      <h3>기기를 두 대 쓰는데 기록이 덮어써졌어요.</h3>
      <p>동기화 충돌은 <strong>마지막 쓰기 우선(last-write-wins)</strong> 방식으로 해결됩니다. 같은 항목을 두 기기에서 각각 수정하면 나중에 저장된 값이 남습니다. 중요한 기록은 리포트 내보내기로 별도 보관하시길 권장합니다.</p>
      <h3>앱을 지우면 기록이 사라지나요?</h3>
      <p>앱을 삭제하면 기기에 저장된 데이터도 함께 삭제됩니다. 로그인해서 동기화를 사용 중이었다면 같은 계정으로 다시 로그인해 복원할 수 있습니다. 게스트로 사용 중이었다면 복원할 수 없으니, 미리 리포트를 내보내 두세요.</p>
      <h3>계정이나 데이터를 지우려면 어떻게 하나요?</h3>
      <p>앱에서 오른쪽 위 사람 아이콘 › <strong>개인정보 및 데이터</strong> › <strong>계정 삭제</strong>를 누르면 바로 삭제됩니다. 앱이 없어도 이메일로 삭제를 요청할 수 있으며, 계정은 유지하고 일부 기록만 지울 수도 있습니다. 자세한 방법과 보관되는 데이터는 <a href="../delete/" data-keep-lang>계정·데이터 삭제</a> 안내를 확인해 주세요.</p>
      <h3>의료진에게 기록을 어떻게 전달하나요?</h3>
      <p>앱 내 <strong>의사용 내보내기</strong> 기능으로 지정한 기간의 투여·체중·증상 기록을 PDF 리포트로 만들어 인쇄하거나 공유할 수 있습니다.</p>
      <h3>Apple 건강 / Health Connect 연동은 필수인가요?</h3>
      <p>아니요, <strong>선택 사항</strong>입니다. 허용하면 체중·걸음 수·안정 시 심박수·수면·활동 에너지를 읽어와 함께 볼 수 있습니다. 권한은 기기 설정에서 언제든지 철회할 수 있습니다.</p>
      <h3>무료로 어디까지 쓸 수 있나요?</h3>
      <p>투여 기록, 체중 기록, 증상 기록 등 <strong>핵심 기록 기능은 무료</strong>로 사용할 수 있습니다. 일부 고급 기능은 프리미엄 구독 이용자에게 제공됩니다.</p>
      <h3>구독은 어떻게 해지하나요?</h3>
      <p>구독 관리 및 해지는 결제한 스토어에서 진행합니다.</p>
      <ul>
        <li><strong>iOS</strong>: 설정 → 본인 이름 → 구독</li>
        <li><strong>Android</strong>: Google Play → 프로필 → 결제 및 구독 → 구독</li>
      </ul>
      <p>해지해도 입력한 기록은 삭제되지 않으며, 프리미엄 전용 기능만 사용할 수 없게 됩니다.</p>
      <h3>환불은 어떻게 받나요?</h3>
      <p>스토어를 통한 결제의 환불은 Apple 및 Google의 환불 정책을 따릅니다. 각 스토어의 구매 내역에서 환불을 요청해 주세요.</p>
      <h3>지원 언어는 무엇인가요?</h3>
      <p>한국어·영어·일본어·중국어·스페인어를 지원하며, 기기 언어에 따라 자동으로 선택됩니다.</p>
      <h2>관련 문서</h2>
      <ul>
        <li><a href="../term/" data-keep-lang>이용약관</a></li>
        <li><a href="../privacy/" data-keep-lang>개인정보 처리방침</a></li>
        <li><a href="../delete/" data-keep-lang>계정·데이터 삭제</a></li>
      </ul>
    `,
  },
  en: {
    pageTitle: "Support — Stepdose",
    docLabel: "Support",
    navLabel: "Support",
    html: `
      <h1>Stepdose Support</h1>
      <p class="intro"><strong>Stepdose</strong> is a <strong>logging tool</strong> for GLP-1 medications: log your doses, follow your titration schedule, record symptoms and weight, and export a report to share at appointments. If you have any questions or run into an issue, feel free to reach out.</p>
      <p class="notice"><strong>Not medical advice.</strong> The escalation suggestions and estimated curves shown in the app are for reference only. Always consult your healthcare provider for any medical decision, including dose changes.</p>
      <hr class="divider" />
      <h2>Contact us</h2>
      <p>Email us and we'll get back to you as soon as possible.</p>
      <ul class="contact-list">
        <li>Operator: CodeForge</li>
        <li>Email: <a href="mailto:admin@getcodeforge.dev">admin@getcodeforge.dev</a></li>
      </ul>
      <p class="note">Including your device (e.g., iPhone 15, Galaxy S24), OS version, and a description of the problem helps us resolve it faster. <strong>You do not need to include personal health records in your email.</strong></p>
      <h2>Frequently asked questions</h2>
      <h3>Does the app change my dose?</h3>
      <p>No. Stepdose <strong>never changes your dose automatically.</strong> The titration ladder shown in the app is an example based on published standard schedules, and any actual dose change must be confirmed with your healthcare provider.</p>
      <h3>I'm not receiving notifications.</h3>
      <p>Dose and escalation reminders rely on your device's local notification features (iOS/Android). Please check that:</p>
      <ul>
        <li>Notification permission is enabled for the app</li>
        <li>Your device is not in Do Not Disturb or Focus mode</li>
        <li>The app is not restricted by battery optimization or power-saving mode</li>
        <li>Reminders are enabled in the app and set to the correct time</li>
      </ul>
      <p><strong>Please manage important medication schedules through other means as well.</strong> We cannot guarantee the timeliness of notifications.</p>
      <h3>Where is my logged data stored?</h3>
      <p>All records are stored <strong>on your device</strong> by default. If you use the app <strong>as a guest without signing in, your data is never sent to our servers.</strong> Signing in with Google or Apple enables cloud sync across your devices.</p>
      <h3>I use two devices and a record got overwritten.</h3>
      <p>Sync conflicts are resolved on a <strong>last-write-wins</strong> basis. If the same item is edited on two devices, the most recently saved value wins. We recommend exporting a report to keep important records separately.</p>
      <h3>If I delete the app, do I lose my records?</h3>
      <p>Deleting the app also deletes the data stored on your device. If you were signed in with sync enabled, you can restore by signing in again with the same account. If you were using the app as a guest, the data cannot be restored — so export a report in advance.</p>
      <h3>How do I delete my account or data?</h3>
      <p>In the app, tap the person icon at the top right › <strong>Privacy &amp; data</strong> › <strong>Delete account</strong>. You can also request deletion by email without the app, or delete only some records and keep your account. See <a href="../delete/" data-keep-lang>Account &amp; data deletion</a> for the steps and what we keep.</p>
      <h3>How do I share records with my healthcare provider?</h3>
      <p>Use the in-app <strong>provider export</strong> feature to generate a printable PDF report of your doses, weight, and symptoms for a selected period, then print or share it.</p>
      <h3>Is Apple Health / Health Connect integration required?</h3>
      <p>No, it is <strong>optional</strong>. If you allow it, the app can read weight, steps, resting heart rate, sleep, and active energy to display alongside your logs. You can revoke the permission at any time in your device settings.</p>
      <h3>What can I use for free?</h3>
      <p><strong>Core logging features are free</strong> — dose logging, weight logging, and symptom logging. Certain advanced features are available to Premium subscribers.</p>
      <h3>How do I cancel my subscription?</h3>
      <p>Manage or cancel your subscription in the store where you purchased it.</p>
      <ul>
        <li><strong>iOS</strong>: Settings → your name → Subscriptions</li>
        <li><strong>Android</strong>: Google Play → profile → Payments & subscriptions → Subscriptions</li>
      </ul>
      <p>Canceling does not delete the records you entered; only Premium-only features become unavailable.</p>
      <h3>How do I get a refund?</h3>
      <p>Refunds for store payments follow Apple's and Google's refund policies. Please request a refund from your purchase history in the respective store.</p>
      <h3>Which languages are supported?</h3>
      <p>Korean, English, Japanese, Chinese, and Spanish, selected automatically based on your device language.</p>
      <h2>Related documents</h2>
      <ul>
        <li><a href="../term/" data-keep-lang>Terms of Service</a></li>
        <li><a href="../privacy/" data-keep-lang>Privacy Policy</a></li>
        <li><a href="../delete/" data-keep-lang>Account &amp; data deletion</a></li>
      </ul>
    `,
  },
  ja: {
    pageTitle: "サポート — Stepdose",
    docLabel: "サポート",
    navLabel: "サポート",
    html: `
      <h1>Stepdose サポート</h1>
      <p class="intro"><strong>Stepdose</strong>は、GLP-1薬剤の投与を記録し、増量スケジュールを追い、症状と体重を残し、受診時に共有できるレポートを作成するための<strong>記録ツール</strong>です。ご不明な点や問題がありましたら、お気軽にお問い合わせください。</p>
      <p class="notice"><strong>医学的助言ではありません。</strong> アプリが示す増量の提案や推定カーブは参考情報です。用量変更を含むすべての医学的判断は、必ず医療従事者にご相談ください。</p>
      <hr class="divider" />
      <h2>お問い合わせ</h2>
      <p>下記のメールへご連絡いただければ、できる限り早く返信いたします。</p>
      <ul class="contact-list">
        <li>運営主体: CodeForge</li>
        <li>メール: <a href="mailto:admin@getcodeforge.dev">admin@getcodeforge.dev</a></li>
      </ul>
      <p class="note">ご使用の端末（例: iPhone 15、Galaxy S24）、OSバージョン、問題の状況を添えていただくと、より迅速な解決に役立ちます。<strong>健康に関する個人の記録をお問い合わせメールに含める必要はありません。</strong></p>
      <h2>よくある質問</h2>
      <h3>アプリが用量を変更しますか？</h3>
      <p>いいえ。Stepdoseが<strong>用量を自動的に変更することはありません。</strong> アプリに表示される増量ラダーは公開された標準スケジュールに基づく例であり、実際の用量変更は必ず医療従事者にご確認ください。</p>
      <h3>通知が届きません。</h3>
      <p>投与・増量の通知は端末OS（iOS/Android）のローカル通知機能に依存します。次の点をご確認ください。</p>
      <ul>
        <li>アプリの<strong>通知権限</strong>が有効になっているか</li>
        <li>端末がおやすみモード／集中モードになっていないか</li>
        <li>バッテリー最適化・省電力モードでアプリが制限されていないか</li>
        <li>アプリ内のリマインダー設定が有効で、時刻が正しいか</li>
      </ul>
      <p><strong>重要な服薬スケジュールは別手段でも管理してください。</strong> 当社は通知の適時性を保証しません。</p>
      <h3>記録したデータはどこに保存されますか？</h3>
      <p>すべての記録は既定で<strong>端末内に保存</strong>されます。ログインせずに<strong>ゲストとして使用する場合、データがサーバーへ送信されることはありません。</strong> GoogleまたはAppleでログインすると、複数端末間のクラウド同期が有効になります。</p>
      <h3>端末を2台使っていますが、記録が上書きされました。</h3>
      <p>同期の競合は<strong>最終書き込み優先（last-write-wins）</strong>で解決されます。同じ項目を2台の端末でそれぞれ編集すると、後から保存された値が残ります。重要な記録はレポート書き出しで別途保管することをおすすめします。</p>
      <h3>アプリを削除すると記録は消えますか？</h3>
      <p>アプリを削除すると端末内のデータも削除されます。ログインして同期を利用していた場合は、同じアカウントで再ログインすると復元できます。ゲストで使用していた場合は復元できませんので、事前にレポートを書き出しておいてください。</p>
      <h3>アカウントやデータを削除するには？</h3>
      <p>アプリ右上の人物アイコン › <strong>プライバシーとデータ</strong> › <strong>アカウント削除</strong>から削除できます。アプリがなくてもメールで削除を依頼でき、アカウントを残して一部の記録だけを削除することもできます。手順と保持されるデータは<a href="../delete/" data-keep-lang>アカウントとデータの削除</a>をご覧ください。</p>
      <h3>医療従事者へ記録をどう渡せばよいですか？</h3>
      <p>アプリ内の<strong>医療従事者向け書き出し</strong>機能で、指定期間の投与・体重・症状の記録をPDFレポートとして作成し、印刷または共有できます。</p>
      <h3>Appleヘルスケア / Health Connect の連携は必須ですか？</h3>
      <p>いいえ、<strong>任意</strong>です。許可すると、体重・歩数・安静時心拍数・睡眠・アクティブエネルギーを読み取って一緒に確認できます。権限は端末設定からいつでも取り消せます。</p>
      <h3>無料でどこまで使えますか？</h3>
      <p>投与記録・体重記録・症状記録などの<strong>中核となる記録機能は無料</strong>で利用できます。一部の高度な機能はプレミアム利用者に提供されます。</p>
      <h3>サブスクリプションはどうやって解約しますか？</h3>
      <p>サブスクリプションの管理・解約は購入したストアで行います。</p>
      <ul>
        <li><strong>iOS</strong>: 設定 → ご自分の名前 → サブスクリプション</li>
        <li><strong>Android</strong>: Google Play → プロフィール → お支払いと定期購入 → 定期購入</li>
      </ul>
      <p>解約しても入力した記録は削除されず、プレミアム専用機能のみ利用できなくなります。</p>
      <h3>返金はどうすればよいですか？</h3>
      <p>ストア経由の支払いの返金は、AppleおよびGoogleの返金ポリシーに従います。各ストアの購入履歴から返金をリクエストしてください。</p>
      <h3>対応言語は何ですか？</h3>
      <p>韓国語・英語・日本語・中国語・スペイン語に対応しており、端末の言語に応じて自動的に選択されます。</p>
      <h2>関連文書</h2>
      <ul>
        <li><a href="../term/" data-keep-lang>利用規約</a></li>
        <li><a href="../privacy/" data-keep-lang>プライバシーポリシー</a></li>
        <li><a href="../delete/" data-keep-lang>アカウントとデータの削除</a></li>
      </ul>
    `,
  },
  zh: {
    pageTitle: "支持 — Stepdose",
    docLabel: "支持",
    navLabel: "支持",
    html: `
      <h1>Stepdose 支持</h1>
      <p class="intro"><strong>Stepdose</strong> 是一款用于 GLP-1 药物的<strong>记录工具</strong>：记录给药、跟进加量计划、记录症状与体重，并生成可在就诊时分享的报告。如有任何疑问或遇到问题，欢迎随时联系我们。</p>
      <p class="notice"><strong>本服务不构成医疗建议。</strong> 应用中显示的加量建议和估算曲线仅供参考。包括剂量调整在内的所有医疗决定，请务必咨询医疗专业人员。</p>
      <hr class="divider" />
      <h2>联系我们</h2>
      <p>请发送邮件至以下地址，我们会尽快回复。</p>
      <ul class="contact-list">
        <li>运营主体：CodeForge</li>
        <li>邮箱：<a href="mailto:admin@getcodeforge.dev">admin@getcodeforge.dev</a></li>
      </ul>
      <p class="note">请附上您使用的设备（例如 iPhone 15、Galaxy S24）、系统版本及问题描述，有助于我们更快解决。<strong>您无需在咨询邮件中附上个人健康记录。</strong></p>
      <h2>常见问题</h2>
      <h3>应用会更改我的剂量吗？</h3>
      <p>不会。Stepdose <strong>绝不会自动更改您的剂量。</strong> 应用中显示的加量阶梯是基于公开标准计划的示例，实际剂量调整务必与医疗专业人员确认。</p>
      <h3>我收不到通知。</h3>
      <p>给药与加量提醒依赖设备操作系统（iOS/Android）的本地通知功能。请检查：</p>
      <ul>
        <li>应用的<strong>通知权限</strong>是否已开启</li>
        <li>设备是否处于勿扰或专注模式</li>
        <li>应用是否被电池优化或省电模式限制</li>
        <li>应用内提醒是否已开启且时间设置正确</li>
      </ul>
      <p><strong>请通过其他方式另行管理重要的用药计划。</strong> 我们无法保证通知的及时性。</p>
      <h3>我记录的数据保存在哪里？</h3>
      <p>所有记录默认<strong>保存在您的设备本地</strong>。若您不登录、<strong>以访客身份使用，数据不会发送至我们的服务器。</strong> 使用 Google 或 Apple 登录后，将启用多设备云端同步。</p>
      <h3>我用两台设备，记录被覆盖了。</h3>
      <p>同步冲突按<strong>最后写入优先（last-write-wins）</strong>方式解决。若同一条目在两台设备上分别被修改，最后保存的数值将保留。建议通过导出报告另行保存重要记录。</p>
      <h3>卸载应用后记录会丢失吗？</h3>
      <p>卸载应用会一并删除设备本地数据。若您此前已登录并启用同步，可使用同一账户重新登录以恢复。若以访客身份使用，则无法恢复，请提前导出报告。</p>
      <h3>如何删除我的账户或数据？</h3>
      <p>在应用中点按右上角的人像图标 › <strong>隐私与数据</strong> › <strong>删除账户</strong>。没有应用也可以通过电子邮件申请删除，或保留账户、只删除部分记录。具体步骤和保留的数据请参阅<a href="../delete/" data-keep-lang>删除账户和数据</a>。</p>
      <h3>如何把记录提供给医疗专业人员？</h3>
      <p>使用应用内的<strong>医疗报告导出</strong>功能，可将指定时间段的给药、体重和症状记录生成 PDF 报告，并进行打印或分享。</p>
      <h3>必须接入 Apple 健康 / Health Connect 吗？</h3>
      <p>不必，这是<strong>可选</strong>功能。授权后，应用可读取体重、步数、静息心率、睡眠和活动能量并一并展示。您可随时在设备设置中撤销授权。</p>
      <h3>免费可以使用哪些功能？</h3>
      <p><strong>核心记录功能免费</strong>，包括给药记录、体重记录和症状记录。部分高级功能面向高级版订阅用户提供。</p>
      <h3>如何取消订阅？</h3>
      <p>订阅的管理和取消请在您购买的商店中进行。</p>
      <ul>
        <li><strong>iOS</strong>：设置 → 您的姓名 → 订阅</li>
        <li><strong>Android</strong>：Google Play → 个人资料 → 付款和订阅 → 订阅</li>
      </ul>
      <p>取消订阅不会删除您输入的记录，仅高级版专属功能将无法使用。</p>
      <h3>如何申请退款？</h3>
      <p>通过商店支付的退款遵循 Apple 和 Google 的退款政策。请在相应商店的购买记录中申请退款。</p>
      <h3>支持哪些语言？</h3>
      <p>支持韩语、英语、日语、中文和西班牙语，并根据设备语言自动选择。</p>
      <h2>相关文档</h2>
      <ul>
        <li><a href="../term/" data-keep-lang>服务条款</a></li>
        <li><a href="../privacy/" data-keep-lang>隐私政策</a></li>
        <li><a href="../delete/" data-keep-lang>删除账户和数据</a></li>
      </ul>
    `,
  },
  es: {
    pageTitle: "Soporte — Stepdose",
    docLabel: "Soporte",
    navLabel: "Soporte",
    html: `
      <h1>Soporte de Stepdose</h1>
      <p class="intro"><strong>Stepdose</strong> es una <strong>herramienta de registro</strong> para medicamentos GLP-1: registra tus dosis, sigue tu calendario de titulación, anota síntomas y peso, y exporta un informe para compartir en tus citas. Si tienes alguna pregunta o problema, no dudes en escribirnos.</p>
      <p class="notice"><strong>No es asesoramiento médico.</strong> Las sugerencias de escalado y las curvas estimadas que muestra la app son solo de referencia. Consulta siempre a tu profesional sanitario para cualquier decisión médica, incluidos los cambios de dosis.</p>
      <hr class="divider" />
      <h2>Contáctanos</h2>
      <p>Envíanos un correo y te responderemos lo antes posible.</p>
      <ul class="contact-list">
        <li>Operador: CodeForge</li>
        <li>Correo: <a href="mailto:admin@getcodeforge.dev">admin@getcodeforge.dev</a></li>
      </ul>
      <p class="note">Incluir tu dispositivo (por ejemplo, iPhone 15, Galaxy S24), la versión del sistema y una descripción del problema nos ayuda a resolverlo más rápido. <strong>No necesitas incluir registros personales de salud en tu correo.</strong></p>
      <h2>Preguntas frecuentes</h2>
      <h3>¿La app cambia mi dosis?</h3>
      <p>No. Stepdose <strong>nunca cambia tu dosis automáticamente.</strong> La escala de titulación que se muestra es un ejemplo basado en calendarios estándar publicados, y cualquier cambio real de dosis debe confirmarse con tu profesional sanitario.</p>
      <h3>No recibo notificaciones.</h3>
      <p>Los recordatorios de dosis y escalado dependen de las notificaciones locales del sistema operativo (iOS/Android). Comprueba que:</p>
      <ul>
        <li>El permiso de notificaciones esté activado para la app</li>
        <li>El dispositivo no esté en modo No molestar o Concentración</li>
        <li>La app no esté restringida por la optimización de batería o el ahorro de energía</li>
        <li>Los recordatorios estén activados en la app y con la hora correcta</li>
      </ul>
      <p><strong>Gestiona también tu calendario de medicación por otros medios.</strong> No podemos garantizar la puntualidad de las notificaciones.</p>
      <h3>¿Dónde se guardan mis registros?</h3>
      <p>Todos los registros se guardan <strong>en tu dispositivo</strong> de forma predeterminada. Si usas la app <strong>como invitado sin iniciar sesión, tus datos nunca se envían a nuestros servidores.</strong> Al iniciar sesión con Google o Apple, se activa la sincronización en la nube entre tus dispositivos.</p>
      <h3>Uso dos dispositivos y se sobrescribió un registro.</h3>
      <p>Los conflictos de sincronización se resuelven por <strong>última escritura ganadora (last-write-wins)</strong>. Si el mismo elemento se edita en dos dispositivos, prevalece el valor guardado más recientemente. Recomendamos exportar un informe para conservar aparte los registros importantes.</p>
      <h3>Si desinstalo la app, ¿pierdo mis registros?</h3>
      <p>Desinstalar la app también elimina los datos guardados en el dispositivo. Si habías iniciado sesión con la sincronización activada, puedes restaurarlos volviendo a iniciar sesión con la misma cuenta. Si usabas la app como invitado, no podrán restaurarse: exporta un informe con antelación.</p>
      <h3>¿Cómo elimino mi cuenta o mis datos?</h3>
      <p>En la app, toca el icono de persona arriba a la derecha › <strong>Privacidad y datos</strong> › <strong>Eliminar cuenta</strong>. También puedes solicitar la eliminación por correo sin la app, o eliminar solo algunos registros y conservar tu cuenta. Consulta <a href="../delete/" data-keep-lang>Eliminar tu cuenta y datos</a> para ver los pasos y qué conservamos.</p>
      <h3>¿Cómo comparto los registros con mi profesional sanitario?</h3>
      <p>Usa la función de <strong>exportación para profesionales</strong> de la app para generar un informe PDF imprimible con tus dosis, peso y síntomas de un período determinado, y luego imprímelo o compártelo.</p>
      <h3>¿Es obligatoria la integración con Apple Salud / Health Connect?</h3>
      <p>No, es <strong>opcional</strong>. Si la permites, la app puede leer peso, pasos, frecuencia cardíaca en reposo, sueño y energía activa para mostrarlos junto a tus registros. Puedes revocar el permiso en cualquier momento en los ajustes del dispositivo.</p>
      <h3>¿Qué puedo usar gratis?</h3>
      <p>Las <strong>funciones básicas de registro son gratuitas</strong>: registro de dosis, de peso y de síntomas. Ciertas funciones avanzadas están disponibles para suscriptores Premium.</p>
      <h3>¿Cómo cancelo mi suscripción?</h3>
      <p>Administra o cancela tu suscripción en la tienda donde la compraste.</p>
      <ul>
        <li><strong>iOS</strong>: Ajustes → tu nombre → Suscripciones</li>
        <li><strong>Android</strong>: Google Play → perfil → Pagos y suscripciones → Suscripciones</li>
      </ul>
      <p>Cancelar no elimina los registros que introdujiste; solo dejan de estar disponibles las funciones exclusivas de Premium.</p>
      <h3>¿Cómo obtengo un reembolso?</h3>
      <p>Los reembolsos de pagos en la tienda siguen las políticas de Apple y Google. Solicita el reembolso desde tu historial de compras en la tienda correspondiente.</p>
      <h3>¿Qué idiomas son compatibles?</h3>
      <p>Coreano, inglés, japonés, chino y español, seleccionados automáticamente según el idioma de tu dispositivo.</p>
      <h2>Documentos relacionados</h2>
      <ul>
        <li><a href="../term/" data-keep-lang>Términos de servicio</a></li>
        <li><a href="../privacy/" data-keep-lang>Política de privacidad</a></li>
        <li><a href="../delete/" data-keep-lang>Eliminar tu cuenta y datos</a></li>
      </ul>
    `,
  },
};
