window.STEPDOSE_LEGAL = window.STEPDOSE_LEGAL || {};
window.STEPDOSE_LEGAL.privacy = {
  ko: {
    pageTitle: "개인정보 처리방침 — Stepdose",
    docLabel: "개인정보 처리방침",
    navLabel: "이용약관",
    html: `
      <h1>Stepdose 개인정보 처리방침</h1>
      <p class="effective-date"><strong>시행일자: 2026년 6월 30일</strong></p>
      <p class="intro"><a href="https://getcodeforge.dev" target="_blank" rel="noopener">CodeForge</a>(이하 "회사")은 이용자의 개인정보를 중요하게 생각하며, 「개인정보 보호법」 등 관련 법령을 준수합니다. 본 처리방침은 모바일 애플리케이션 <strong>Stepdose</strong>(이하 "서비스")가 어떤 개인정보를 수집·이용·보관·제공하는지 설명합니다.</p>
      <p class="notice"><strong>건강 정보에 관한 고지.</strong> 서비스가 다루는 복약·증상·체중 기록은 「개인정보 보호법」상 <strong>민감정보(건강에 관한 정보)</strong>에 해당합니다. 회사는 이를 <strong>이용자의 별도 동의</strong>에 따라 서비스 제공 목적으로만 처리하며, <strong>광고·마케팅 목적으로 이용하거나 제3자에게 판매하지 않습니다.</strong></p>
      <hr class="divider" />
      <h2>1. 수집하는 개인정보 항목</h2>
      <p>서비스는 다음 정보를 수집·처리합니다.</p>
      <h3>가. 건강 관련 기록 (민감정보 — 가장 중요)</h3>
      <ul>
        <li><strong>복약·투여 기록</strong>: 약물명, 용량, 투여 경로(주사/경구), 투여 일시, 주사 부위, 투여 시 컨디션, 메모</li>
        <li><strong>증량(titration) 정보</strong>: 현재 사다리 단계, 증량 이력</li>
        <li><strong>증상 기록</strong>: 부작용의 종류, 강도, 발생 일시</li>
        <li><strong>체중 기록</strong>: 체중 값(내부적으로 kg 저장) 및 측정 일시</li>
        <li><strong>(선택) 건강 앱 지표</strong>: 이용자가 명시적으로 허용한 경우 Apple 건강 또는 Android Health Connect에서 읽어온 체중, 걸음 수, 안정 시 심박수, 수면, 활동 에너지</li>
      </ul>
      <p class="note">이 기록은 모두 <strong>이용자가 직접 입력하거나 명시적으로 연동을 허용한</strong> 정보입니다. 서비스는 이용자 몰래 건강 정보를 수집하지 않습니다.</p>
      <h3>나. 계정 및 식별 정보</h3>
      <ul>
        <li>게스트 이용 시: 기기 내 로컬 식별자(자동 생성). 회사 서버로 전송되지 않습니다.</li>
        <li>(선택) 로그인 시: Apple, Google 또는 이메일 계정의 식별 정보(계정 식별자, 이메일 주소)</li>
      </ul>
      <h3>다. 구독 및 설정 정보</h3>
      <ul>
        <li>구독 상태, 구독 상품 식별자, 구독 시작·만료 정보</li>
        <li>앱 언어, 단위 설정(kg/lb), 온보딩 완료 여부</li>
        <li>리마인더(알림) 설정 및 예약 시각</li>
      </ul>
      <p class="note">서비스는 이름·전화번호·주민등록번호 등 별도의 회원 식별 정보를 수집하지 않습니다.</p>
      <h2>2. 개인정보의 수집 방법</h2>
      <ul>
        <li>이용자가 서비스 내에서 직접 기록을 입력할 때</li>
        <li>이용자가 Apple 건강 / Health Connect 연동에 명시적으로 동의한 경우, 해당 지표를 읽어오는 과정에서</li>
        <li>이용자가 Apple·Google·이메일 로그인에 동의한 경우, 해당 인증 과정에서</li>
        <li>인앱 결제 시 스토어 및 결제 관리 서비스로부터 구독 상태를 확인하는 과정에서</li>
      </ul>
      <h2>3. 개인정보의 이용 목적</h2>
      <ol>
        <li>복약·증상·체중 기록의 저장 및 표시</li>
        <li>다음 복용 시점 안내 및 증량 시점 제안(참고용 계산)</li>
        <li>체중 추세, 약물 농도 추정 곡선 등 시각화 제공</li>
        <li>의료진 전달용 PDF 리포트 생성</li>
        <li>복용·증량 로컬 알림 발송</li>
        <li>로그인 이용자의 기기 간 데이터 동기화 및 앱 재설치 시 복원</li>
        <li>무료/프리미엄 구독 상태 확인 및 기능 제한 관리</li>
        <li>다국어 환경 및 사용자 설정 제공</li>
        <li>서비스 운영·개선 및 문의 대응</li>
      </ol>
      <p class="note">회사는 건강 관련 기록을 <strong>광고·프로파일링·마케팅 목적으로 이용하지 않으며, 자동화된 의사결정(용량 자동 변경 등)에 사용하지 않습니다.</strong></p>
      <h2>4. 개인정보의 보관 및 파기</h2>
      <ol>
        <li><strong>기기 저장이 기본입니다.</strong> 모든 기록은 기기 내부(SQLite)에 저장되며, 이것이 데이터의 진실의 원천입니다.</li>
        <li><strong>클라우드 동기화는 선택(옵트인)입니다.</strong> 이용자가 로그인하지 않은 <strong>게스트 상태에서는 기록이 회사 서버로 전송되지 않습니다.</strong></li>
        <li>로그인한 이용자의 기록은 서비스 제공 기간 동안 클라우드에 보관됩니다.</li>
        <li>이용자가 앱 내에서 기록을 삭제하면 해당 데이터는 기기에서 삭제되며, 동기화 시 클라우드에서도 삭제됩니다.</li>
        <li>이용자가 계정 삭제 또는 데이터 삭제를 요청하는 경우, 관련 법령에 따라 보관이 필요한 경우를 제외하고 지체 없이 파기합니다.</li>
        <li>앱을 삭제하면 기기에 저장된 로컬 데이터는 함께 삭제됩니다. 클라우드에 동기화된 데이터의 삭제는 별도로 요청해야 합니다.</li>
      </ol>
      <h2>5. 개인정보의 제3자 제공 및 처리위탁</h2>
      <p>회사는 서비스 제공을 위해 다음의 외부 서비스에 개인정보 처리를 위탁하거나 정보를 전달합니다.</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>수탁자 / 제3자</th>
              <th>처리 목적</th>
              <th>처리 항목</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Supabase</strong></td>
              <td>로그인 인증 및 기록 데이터의 저장·동기화 (<strong>로그인 시에만</strong>)</td>
              <td>계정 식별자, 복약·증상·체중 기록, 설정 정보</td>
            </tr>
            <tr>
              <td><strong>Apple / Google</strong> (로그인)</td>
              <td>소셜 로그인 인증</td>
              <td>계정 식별자, 이메일 주소</td>
            </tr>
            <tr>
              <td><strong>RevenueCat</strong></td>
              <td>인앱 구독 상태 관리 및 검증</td>
              <td>구독 식별자, 구독 상태 (<strong>건강 기록은 전달되지 않음</strong>)</td>
            </tr>
            <tr>
              <td><strong>Apple App Store / Google Play</strong></td>
              <td>인앱 결제 처리</td>
              <td>결제 정보(각 스토어가 처리)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>결제 정보는 Apple 및 Google이 직접 처리하며, 회사는 카드 번호 등 결제 수단 정보를 보관하지 않습니다.</li>
        <li>회사는 이용자의 <strong>건강 관련 기록을 제3자에게 판매하거나 광고 목적으로 제공하지 않습니다.</strong></li>
        <li>이용자가 <strong>게스트로 이용하는 경우, 건강 기록은 어떠한 외부 서비스로도 전송되지 않습니다.</strong></li>
      </ul>
      <h2>6. 건강 앱 연동에 관한 고지</h2>
      <ol>
        <li>서비스는 이용자가 명시적으로 권한을 허용한 경우에만 Apple 건강 또는 Android Health Connect의 지표를 <strong>읽어옵니다</strong>.</li>
        <li>연동은 서비스 내 표시·기록 목적으로만 사용되며, 그 외 목적으로 사용되지 않습니다.</li>
        <li>이용자는 기기 설정(iOS 건강 앱 / Android Health Connect)에서 연동 권한을 언제든지 철회할 수 있습니다. 철회 시 해당 지표 표시 기능이 제한될 수 있습니다.</li>
      </ol>
      <h2>7. 이용자의 권리</h2>
      <p>이용자는 언제든지 다음 권리를 행사할 수 있습니다.</p>
      <ol>
        <li>본인의 복약·증상·체중 기록 열람·수정·삭제</li>
        <li>기록의 <strong>내보내기</strong>(PDF 리포트) — 앱 내 의사용 내보내기 기능</li>
        <li>알림 권한 및 건강 앱 연동 권한의 허용·철회 (기기 설정)</li>
        <li>계정 연동 해제 및 계정 삭제</li>
        <li>클라우드 동기화 중단(로그아웃 시 로컬 전용 이용)</li>
        <li>개인정보(민감정보 포함) 처리에 대한 동의 철회 및 처리 정지 요청</li>
      </ol>
      <p>권리 행사는 앱 내 기능 또는 아래 문의처를 통해 가능합니다.</p>
      <h2>8. 개인정보의 안전성 확보 조치</h2>
      <ol>
        <li>데이터베이스에 Row Level Security(RLS)를 적용하여 이용자가 본인의 데이터에만 접근할 수 있도록 제한합니다.</li>
        <li>외부 서비스와의 통신은 암호화된 연결(HTTPS)을 사용합니다.</li>
        <li>기록의 기본 저장 위치를 <strong>이용자 기기</strong>로 두어, 클라우드로 전송되는 데이터를 최소화합니다.</li>
      </ol>
      <h2>9. 개인정보 보호책임자</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>구분</th>
              <th>내용</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>보호책임자</td>
              <td>CodeForge</td>
            </tr>
            <tr>
              <td>연락처(이메일)</td>
              <td><a href="mailto:admin@getcodeforge.dev">admin@getcodeforge.dev</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>개인정보 관련 문의, 불만 처리, 피해 구제 등에 관한 사항은 위 연락처로 문의할 수 있습니다.</p>
      <h2>10. 처리방침의 변경</h2>
      <p>본 처리방침이 변경되는 경우, 변경 사항을 서비스 화면 또는 회사가 정한 방법으로 사전에 공지합니다.</p>
      <p class="closing">본 개인정보 처리방침은 2026년 6월 30일부터 시행됩니다.</p>
    `,
  },
  en: {
    pageTitle: "Privacy Policy — Stepdose",
    docLabel: "Privacy Policy",
    navLabel: "Terms of Service",
    html: `
      <h1>Stepdose Privacy Policy</h1>
      <p class="effective-date"><strong>Effective date: June 30, 2026</strong></p>
      <p class="intro"><a href="https://getcodeforge.dev" target="_blank" rel="noopener">CodeForge</a> (the "Company") takes your privacy seriously and complies with applicable data protection laws. This Policy explains what personal information the mobile application <strong>Stepdose</strong> (the "Service") collects, uses, stores, and shares.</p>
      <p class="notice"><strong>Notice about health information.</strong> The dose, symptom, and weight records handled by the Service constitute <strong>sensitive information (health data)</strong>. The Company processes it <strong>only with your separate consent</strong> and solely to provide the Service. We <strong>never use it for advertising or marketing, and never sell it to third parties.</strong></p>
      <hr class="divider" />
      <h2>1. Information We Collect</h2>
      <p>The Service collects and processes the following information.</p>
      <h3>a. Health-related records (sensitive data — most important)</h3>
      <ul>
        <li><strong>Dose records</strong>: medication name, dosage, route (injection/oral), date and time, injection site, how you felt, notes</li>
        <li><strong>Titration information</strong>: current ladder step, escalation history</li>
        <li><strong>Symptom records</strong>: type and severity of side effects, date and time</li>
        <li><strong>Weight records</strong>: weight values (stored internally in kg) and measurement times</li>
        <li><strong>(Optional) Health app metrics</strong>: weight, steps, resting heart rate, sleep, and active energy read from Apple Health or Android Health Connect, only if you explicitly grant permission</li>
      </ul>
      <p class="note">All of these records are information <strong>you enter yourself or explicitly allow us to read</strong>. The Service never collects health information without your knowledge.</p>
      <h3>b. Account and identifier information</h3>
      <ul>
        <li>As a guest: a local, automatically generated identifier on your device. It is not transmitted to Company servers.</li>
        <li>(Optional) When signed in: identifier information from your Apple, Google, or email account (account identifier, email address)</li>
      </ul>
      <h3>c. Subscription and settings information</h3>
      <ul>
        <li>Subscription status, product identifier, start and expiration information</li>
        <li>App language, unit preference (kg/lb), onboarding completion</li>
        <li>Reminder (notification) settings and scheduled times</li>
      </ul>
      <p class="note">The Service does not collect names, phone numbers, national identification numbers, or similar identifying information.</p>
      <h2>2. How We Collect Information</h2>
      <ul>
        <li>When you enter records directly in the Service</li>
        <li>When you explicitly consent to Apple Health / Health Connect integration, during the reading of those metrics</li>
        <li>When you consent to signing in with Apple, Google, or email, during authentication</li>
        <li>When verifying subscription status with the stores and the purchase management service during in-app purchases</li>
      </ul>
      <h2>3. Purposes of Use</h2>
      <ol>
        <li>Storing and displaying dose, symptom, and weight records</li>
        <li>Next-dose guidance and escalation suggestions (reference calculations)</li>
        <li>Providing visualizations such as weight trends and estimated drug-level curves</li>
        <li>Generating PDF reports to share with healthcare providers</li>
        <li>Sending local dose and escalation notifications</li>
        <li>Syncing data across devices for signed-in users and restoring after reinstall</li>
        <li>Verifying free/Premium subscription status and managing feature limits</li>
        <li>Providing multilingual and user preference settings</li>
        <li>Operating and improving the Service and responding to inquiries</li>
      </ol>
      <p class="note">The Company does <strong>not use health-related records for advertising, profiling, or marketing, and does not use them for automated decision-making (such as changing your dose automatically).</strong></p>
      <h2>4. Retention and Deletion</h2>
      <ol>
        <li><strong>On-device storage is the default.</strong> All records are stored on your device (SQLite), which is the source of truth.</li>
        <li><strong>Cloud sync is opt-in.</strong> If you are not signed in and use the Service <strong>as a guest, your records are never transmitted to Company servers.</strong></li>
        <li>For signed-in users, records are retained in the cloud for the duration of Service provision.</li>
        <li>When you delete a record in the app, it is deleted from your device and, upon sync, from the cloud as well.</li>
        <li>If you request account deletion or data deletion, we delete the data without delay, except where retention is required by law.</li>
        <li>Deleting the app removes locally stored data. Deletion of data synced to the cloud must be requested separately.</li>
      </ol>
      <h2>5. Sharing and Processing by Third Parties</h2>
      <p>To provide the Service, the Company entrusts processing to, or transfers information to, the following external services.</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Processor / Third party</th>
              <th>Purpose</th>
              <th>Data processed</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Supabase</strong></td>
              <td>Authentication and storage/sync of log data (<strong>only when signed in</strong>)</td>
              <td>Account identifier, dose/symptom/weight records, settings</td>
            </tr>
            <tr>
              <td><strong>Apple / Google</strong> (Sign-in)</td>
              <td>Social sign-in authentication</td>
              <td>Account identifier, email address</td>
            </tr>
            <tr>
              <td><strong>RevenueCat</strong></td>
              <td>In-app subscription status management and validation</td>
              <td>Subscription identifier and status (<strong>no health records are transmitted</strong>)</td>
            </tr>
            <tr>
              <td><strong>Apple App Store / Google Play</strong></td>
              <td>In-app payment processing</td>
              <td>Payment information (handled by each store)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>Payment information is handled directly by Apple and Google; the Company does not store card numbers or other payment credentials.</li>
        <li>The Company <strong>does not sell your health-related records to third parties or provide them for advertising purposes.</strong></li>
        <li>If you <strong>use the Service as a guest, your health records are not transmitted to any external service.</strong></li>
      </ul>
      <h2>6. Notice on Health App Integration</h2>
      <ol>
        <li>The Service <strong>reads</strong> metrics from Apple Health or Android Health Connect only if you explicitly grant permission.</li>
        <li>The integration is used solely to display and log data within the Service and for no other purpose.</li>
        <li>You may revoke the integration permission at any time in your device settings (iOS Health app / Android Health Connect). Doing so may limit the display of those metrics.</li>
      </ol>
      <h2>7. Your Rights</h2>
      <p>You may exercise the following rights at any time.</p>
      <ol>
        <li>Access, correct, or delete your dose, symptom, and weight records</li>
        <li><strong>Export</strong> your records (PDF report) using the in-app provider export feature</li>
        <li>Grant or revoke notification and health app permissions (device settings)</li>
        <li>Unlink your account and delete your account</li>
        <li>Stop cloud sync (sign out and use the Service locally only)</li>
        <li>Withdraw consent to processing of personal information (including sensitive data) and request suspension of processing</li>
      </ol>
      <p>You can exercise these rights through in-app features or by contacting us below.</p>
      <h2>8. Security Measures</h2>
      <ol>
        <li>Row Level Security (RLS) is applied to the database so that you can access only your own data.</li>
        <li>Communication with external services uses encrypted connections (HTTPS).</li>
        <li>Records are stored on <strong>your device</strong> by default, minimizing data transmitted to the cloud.</li>
      </ol>
      <h2>9. Privacy Contact</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Responsible party</td>
              <td>CodeForge</td>
            </tr>
            <tr>
              <td>Contact (email)</td>
              <td><a href="mailto:admin@getcodeforge.dev">admin@getcodeforge.dev</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>For privacy inquiries, complaints, or remedies, please contact us at the address above.</p>
      <h2>10. Changes to This Policy</h2>
      <p>If this Policy changes, we will announce the changes in advance in the Service or by other means determined by the Company.</p>
      <p class="closing">This Privacy Policy is effective from June 30, 2026.</p>
    `,
  },
  ja: {
    pageTitle: "プライバシーポリシー — Stepdose",
    docLabel: "プライバシーポリシー",
    navLabel: "利用規約",
    html: `
      <h1>Stepdose プライバシーポリシー</h1>
      <p class="effective-date"><strong>施行日: 2026年6月30日</strong></p>
      <p class="intro"><a href="https://getcodeforge.dev" target="_blank" rel="noopener">CodeForge</a>（以下「当社」）は利用者の個人情報を重要視し、関連法令を遵守します。本ポリシーは、モバイルアプリケーション <strong>Stepdose</strong>（以下「本サービス」）がどのような個人情報を収集・利用・保管・提供するかを説明します。</p>
      <p class="notice"><strong>健康情報に関する告知。</strong> 本サービスが扱う投与・症状・体重の記録は<strong>要配慮個人情報（健康に関する情報）</strong>に該当します。当社はこれを<strong>利用者の個別の同意</strong>に基づき、本サービスの提供目的のみで処理し、<strong>広告・マーケティング目的で利用したり第三者に販売したりすることはありません。</strong></p>
      <hr class="divider" />
      <h2>1. 収集する個人情報の項目</h2>
      <p>本サービスは次の情報を収集・処理します。</p>
      <h3>ア. 健康関連の記録（要配慮個人情報 — 最重要）</h3>
      <ul>
        <li><strong>投与記録</strong>: 薬剤名、用量、投与経路（注射／経口）、投与日時、注射部位、投与時の体調、メモ</li>
        <li><strong>増量（タイトレーション）情報</strong>: 現在のラダー段階、増量履歴</li>
        <li><strong>症状記録</strong>: 副作用の種類、強度、発生日時</li>
        <li><strong>体重記録</strong>: 体重の値（内部的にkgで保存）および測定日時</li>
        <li><strong>（任意）ヘルスアプリ指標</strong>: 利用者が明示的に許可した場合に、Appleヘルスケアまたは Android Health Connect から読み取る体重、歩数、安静時心拍数、睡眠、アクティブエネルギー</li>
      </ul>
      <p class="note">これらの記録はすべて<strong>利用者が自ら入力したか、明示的に連携を許可した</strong>情報です。本サービスが利用者に無断で健康情報を収集することはありません。</p>
      <h3>イ. アカウントおよび識別情報</h3>
      <ul>
        <li>ゲスト利用時: 端末内のローカル識別子（自動生成）。当社サーバーへは送信されません。</li>
        <li>（任意）ログイン時: Apple、Googleまたはメールアカウントの識別情報（アカウント識別子、メールアドレス）</li>
      </ul>
      <h3>ウ. サブスクリプションおよび設定情報</h3>
      <ul>
        <li>サブスクリプション状態、商品識別子、開始・満了情報</li>
        <li>アプリ言語、単位設定（kg/lb）、オンボーディング完了状況</li>
        <li>リマインダー（通知）設定および予約時刻</li>
      </ul>
      <p class="note">本サービスは氏名・電話番号・個人番号等の会員識別情報を収集しません。</p>
      <h2>2. 個人情報の収集方法</h2>
      <ul>
        <li>利用者が本サービス内で直接記録を入力するとき</li>
        <li>利用者がAppleヘルスケア／Health Connect連携に明示的に同意した場合、当該指標を読み取る過程で</li>
        <li>利用者がApple・Google・メールでのログインに同意した場合、その認証過程で</li>
        <li>アプリ内課金の際に、ストアおよび購入管理サービスからサブスクリプション状態を確認する過程で</li>
      </ul>
      <h2>3. 個人情報の利用目的</h2>
      <ol>
        <li>投与・症状・体重の記録の保存および表示</li>
        <li>次回投与時期の案内および増量時期の提案（参考用の計算）</li>
        <li>体重推移、薬物量推定カーブ等の可視化の提供</li>
        <li>医療従事者への共有用PDFレポートの生成</li>
        <li>投与・増量のローカル通知の送信</li>
        <li>ログイン利用者の端末間データ同期およびアプリ再インストール時の復元</li>
        <li>無料／プレミアムのサブスクリプション状態の確認および機能制限の管理</li>
        <li>多言語環境および利用者設定の提供</li>
        <li>サービスの運営・改善およびお問い合わせ対応</li>
      </ol>
      <p class="note">当社は健康関連の記録を<strong>広告・プロファイリング・マーケティング目的で利用せず、自動化された意思決定（用量の自動変更等）にも使用しません。</strong></p>
      <h2>4. 個人情報の保管および廃棄</h2>
      <ol>
        <li><strong>端末保存が既定です。</strong> すべての記録は端末内（SQLite）に保存され、これがデータの真実の源です。</li>
        <li><strong>クラウド同期は任意（オプトイン）です。</strong> ログインしていない<strong>ゲスト状態では、記録が当社サーバーへ送信されることはありません。</strong></li>
        <li>ログインした利用者の記録は、サービス提供期間中クラウドに保管されます。</li>
        <li>利用者がアプリ内で記録を削除すると、当該データは端末から削除され、同期時にクラウドからも削除されます。</li>
        <li>利用者がアカウント削除またはデータ削除を請求した場合、法令により保管が必要な場合を除き、遅滞なく廃棄します。</li>
        <li>アプリを削除すると端末内のローカルデータも削除されます。クラウドに同期されたデータの削除は別途ご請求ください。</li>
      </ol>
      <h2>5. 個人情報の第三者提供および処理委託</h2>
      <p>当社はサービス提供のため、次の外部サービスに個人情報の処理を委託し、または情報を提供します。</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>受託者 / 第三者</th>
              <th>処理目的</th>
              <th>処理項目</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Supabase</strong></td>
              <td>ログイン認証および記録データの保存・同期（<strong>ログイン時のみ</strong>）</td>
              <td>アカウント識別子、投与・症状・体重の記録、設定情報</td>
            </tr>
            <tr>
              <td><strong>Apple / Google</strong>（ログイン）</td>
              <td>ソーシャルログイン認証</td>
              <td>アカウント識別子、メールアドレス</td>
            </tr>
            <tr>
              <td><strong>RevenueCat</strong></td>
              <td>アプリ内サブスクリプション状態の管理および検証</td>
              <td>サブスクリプション識別子、状態（<strong>健康記録は送信されません</strong>）</td>
            </tr>
            <tr>
              <td><strong>Apple App Store / Google Play</strong></td>
              <td>アプリ内課金処理</td>
              <td>決済情報（各ストアが処理）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>決済情報はAppleおよびGoogleが直接処理し、当社はカード番号等の決済手段情報を保管しません。</li>
        <li>当社は利用者の<strong>健康関連の記録を第三者に販売したり、広告目的で提供したりしません。</strong></li>
        <li>利用者が<strong>ゲストとして利用する場合、健康記録はいかなる外部サービスにも送信されません。</strong></li>
      </ul>
      <h2>6. ヘルスアプリ連携に関する告知</h2>
      <ol>
        <li>本サービスは、利用者が明示的に権限を許可した場合にのみ、Appleヘルスケアまたは Android Health Connect の指標を<strong>読み取ります</strong>。</li>
        <li>連携は本サービス内での表示・記録の目的のみに使用され、それ以外の目的では使用されません。</li>
        <li>利用者は端末設定（iOSヘルスケアアプリ／Android Health Connect）から連携権限をいつでも取り消せます。取り消した場合、当該指標の表示機能が制限されることがあります。</li>
      </ol>
      <h2>7. 利用者の権利</h2>
      <p>利用者はいつでも次の権利を行使できます。</p>
      <ol>
        <li>ご本人の投与・症状・体重の記録の閲覧・訂正・削除</li>
        <li>記録の<strong>書き出し</strong>（PDFレポート） — アプリ内の医療従事者向け書き出し機能</li>
        <li>通知権限およびヘルスアプリ連携権限の許可・取消（端末設定）</li>
        <li>アカウント連携の解除およびアカウントの削除</li>
        <li>クラウド同期の停止（ログアウトしてローカル専用で利用）</li>
        <li>個人情報（要配慮個人情報を含む）の処理に対する同意の撤回および処理停止の請求</li>
      </ol>
      <p>権利の行使は、アプリ内機能または下記のお問い合わせ先から行えます。</p>
      <h2>8. 個人情報の安全性確保措置</h2>
      <ol>
        <li>データベースに Row Level Security（RLS）を適用し、利用者がご本人のデータにのみアクセスできるよう制限します。</li>
        <li>外部サービスとの通信には暗号化された接続（HTTPS）を使用します。</li>
        <li>記録の既定の保存先を<strong>利用者の端末</strong>とし、クラウドへ送信されるデータを最小化します。</li>
      </ol>
      <h2>9. 個人情報保護責任者</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>区分</th>
              <th>内容</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>保護責任者</td>
              <td>CodeForge</td>
            </tr>
            <tr>
              <td>連絡先（メール）</td>
              <td><a href="mailto:admin@getcodeforge.dev">admin@getcodeforge.dev</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>個人情報に関するお問い合わせ、苦情処理、被害救済等については上記連絡先までご連絡ください。</p>
      <h2>10. ポリシーの変更</h2>
      <p>本ポリシーを変更する場合、変更内容を本サービス画面または当社が定める方法で事前に告知します。</p>
      <p class="closing">本プライバシーポリシーは2026年6月30日より施行されます。</p>
    `,
  },
  zh: {
    pageTitle: "隐私政策 — Stepdose",
    docLabel: "隐私政策",
    navLabel: "服务条款",
    html: `
      <h1>Stepdose 隐私政策</h1>
      <p class="effective-date"><strong>生效日期：2026年6月30日</strong></p>
      <p class="intro"><a href="https://getcodeforge.dev" target="_blank" rel="noopener">CodeForge</a>（以下称“公司”）高度重视用户的个人信息，并遵守相关法律法规。本政策说明移动应用程序 <strong>Stepdose</strong>（以下称“服务”）收集、使用、保存和提供哪些个人信息。</p>
      <p class="notice"><strong>关于健康信息的声明。</strong> 服务处理的用药、症状和体重记录属于<strong>敏感信息（健康相关信息）</strong>。公司仅在获得<strong>用户单独同意</strong>的前提下，为提供服务之目的处理这些信息，<strong>绝不用于广告或营销，也绝不向第三方出售。</strong></p>
      <hr class="divider" />
      <h2>1. 收集的个人信息项目</h2>
      <p>服务收集并处理以下信息。</p>
      <h3>甲. 健康相关记录（敏感信息 — 最重要）</h3>
      <ul>
        <li><strong>用药记录</strong>：药物名称、剂量、给药途径（注射／口服）、给药时间、注射部位、给药时身体状况、备注</li>
        <li><strong>加量（滴定）信息</strong>：当前阶梯级别、加量历史</li>
        <li><strong>症状记录</strong>：副作用类型、强度、发生时间</li>
        <li><strong>体重记录</strong>：体重数值（内部以 kg 存储）及测量时间</li>
        <li><strong>（可选）健康应用指标</strong>：仅在用户明确授权时，从 Apple 健康或 Android Health Connect 读取的体重、步数、静息心率、睡眠、活动能量</li>
      </ul>
      <p class="note">上述记录均为<strong>用户本人输入或明确授权读取</strong>的信息。服务不会在用户不知情的情况下收集健康信息。</p>
      <h3>乙. 账户及标识信息</h3>
      <ul>
        <li>访客使用时：设备本地标识符（自动生成），不会发送至公司服务器。</li>
        <li>（可选）登录时：Apple、Google 或电子邮件账户的标识信息（账户标识符、邮箱地址）</li>
      </ul>
      <h3>丙. 订阅及设置信息</h3>
      <ul>
        <li>订阅状态、订阅产品标识符、订阅开始与到期信息</li>
        <li>应用语言、单位设置（kg/lb）、引导流程完成状态</li>
        <li>提醒（通知）设置及预定时间</li>
      </ul>
      <p class="note">服务不收集姓名、电话号码、身份证件号码等单独的会员标识信息。</p>
      <h2>2. 个人信息的收集方式</h2>
      <ul>
        <li>用户在服务内直接输入记录时</li>
        <li>用户明确同意接入 Apple 健康／Health Connect 后，在读取相关指标的过程中</li>
        <li>用户同意使用 Apple、Google 或电子邮件登录时，在认证过程中</li>
        <li>应用内购买时，向商店及购买管理服务确认订阅状态的过程中</li>
      </ul>
      <h2>3. 个人信息的使用目的</h2>
      <ol>
        <li>保存并展示用药、症状、体重记录</li>
        <li>下次给药时间提示及加量时机建议（参考性计算）</li>
        <li>提供体重趋势、药量估算曲线等可视化内容</li>
        <li>生成供医疗专业人员参考的 PDF 报告</li>
        <li>发送用药与加量的本地通知</li>
        <li>为登录用户提供跨设备数据同步及重装后的恢复</li>
        <li>确认免费／高级版订阅状态并管理功能限制</li>
        <li>提供多语言环境及用户设置</li>
        <li>运营和改进服务并处理咨询</li>
      </ol>
      <p class="note">公司<strong>不会将健康相关记录用于广告、画像分析或营销，也不会用于自动化决策（如自动更改剂量）。</strong></p>
      <h2>4. 个人信息的保存与销毁</h2>
      <ol>
        <li><strong>默认存储在设备本地。</strong> 所有记录保存在设备内（SQLite），这是数据的真实来源。</li>
        <li><strong>云端同步为可选（选择加入）功能。</strong> 未登录的<strong>访客状态下，记录不会发送至公司服务器。</strong></li>
        <li>登录用户的记录会在服务提供期间保存于云端。</li>
        <li>用户在应用内删除记录后，该数据会从设备中删除，并在同步时从云端一并删除。</li>
        <li>用户请求删除账户或数据时，除法律要求保存的情形外，公司将立即予以销毁。</li>
        <li>卸载应用会一并删除设备本地数据。已同步至云端的数据需另行申请删除。</li>
      </ol>
      <h2>5. 个人信息的第三方提供及处理委托</h2>
      <p>为提供服务，公司将个人信息的处理委托给以下外部服务或向其传输信息。</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>受托方 / 第三方</th>
              <th>处理目的</th>
              <th>处理项目</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Supabase</strong></td>
              <td>登录认证及记录数据的存储与同步（<strong>仅在登录时</strong>）</td>
              <td>账户标识符、用药／症状／体重记录、设置信息</td>
            </tr>
            <tr>
              <td><strong>Apple / Google</strong>（登录）</td>
              <td>社交登录认证</td>
              <td>账户标识符、邮箱地址</td>
            </tr>
            <tr>
              <td><strong>RevenueCat</strong></td>
              <td>应用内订阅状态管理与校验</td>
              <td>订阅标识符、订阅状态（<strong>不传输健康记录</strong>）</td>
            </tr>
            <tr>
              <td><strong>Apple App Store / Google Play</strong></td>
              <td>应用内支付处理</td>
              <td>支付信息（由各商店处理）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>支付信息由 Apple 和 Google 直接处理，公司不保存卡号等支付方式信息。</li>
        <li>公司<strong>不会向第三方出售用户的健康相关记录，也不会将其用于广告目的。</strong></li>
        <li>用户<strong>以访客身份使用时，健康记录不会发送至任何外部服务。</strong></li>
      </ul>
      <h2>6. 关于健康应用接入的说明</h2>
      <ol>
        <li>仅在用户明确授权的情况下，服务才会<strong>读取</strong> Apple 健康或 Android Health Connect 的指标。</li>
        <li>接入仅用于在服务内展示和记录，不用于其他目的。</li>
        <li>用户可随时在设备设置（iOS 健康应用／Android Health Connect）中撤销接入授权。撤销后相关指标的展示功能可能受限。</li>
      </ol>
      <h2>7. 用户的权利</h2>
      <p>用户可随时行使以下权利。</p>
      <ol>
        <li>查阅、更正或删除本人的用药、症状、体重记录</li>
        <li>通过应用内的医疗报告导出功能<strong>导出</strong>记录（PDF 报告）</li>
        <li>授予或撤销通知权限及健康应用接入权限（设备设置）</li>
        <li>解除账户关联及删除账户</li>
        <li>停止云端同步（退出登录后仅在本地使用）</li>
        <li>撤回对个人信息（含敏感信息）处理的同意并要求停止处理</li>
      </ol>
      <p>可通过应用内功能或下方联系方式行使上述权利。</p>
      <h2>8. 个人信息的安全保障措施</h2>
      <ol>
        <li>对数据库启用行级安全（RLS），限制用户仅能访问本人的数据。</li>
        <li>与外部服务的通信采用加密连接（HTTPS）。</li>
        <li>将记录的默认存储位置设为<strong>用户设备</strong>，尽量减少传输至云端的数据。</li>
      </ol>
      <h2>9. 个人信息保护负责人</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>项目</th>
              <th>内容</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>保护负责人</td>
              <td>CodeForge</td>
            </tr>
            <tr>
              <td>联系方式（邮箱）</td>
              <td><a href="mailto:admin@getcodeforge.dev">admin@getcodeforge.dev</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>有关个人信息的咨询、投诉处理及权益救济等事项，请通过上述联系方式与我们联系。</p>
      <h2>10. 政策的变更</h2>
      <p>本政策如有变更，我们将通过服务界面或公司确定的其他方式提前公告变更内容。</p>
      <p class="closing">本隐私政策自 2026年6月30日起生效。</p>
    `,
  },
  es: {
    pageTitle: "Política de privacidad — Stepdose",
    docLabel: "Política de privacidad",
    navLabel: "Términos de servicio",
    html: `
      <h1>Política de privacidad de Stepdose</h1>
      <p class="effective-date"><strong>Fecha de vigencia: 30 de junio de 2026</strong></p>
      <p class="intro"><a href="https://getcodeforge.dev" target="_blank" rel="noopener">CodeForge</a> (la "Compañía") se toma en serio su privacidad y cumple con la normativa de protección de datos aplicable. Esta Política explica qué información personal recopila, usa, almacena y comparte la aplicación móvil <strong>Stepdose</strong> (el "Servicio").</p>
      <p class="notice"><strong>Aviso sobre información de salud.</strong> Los registros de dosis, síntomas y peso que maneja el Servicio constituyen <strong>información sensible (datos de salud)</strong>. La Compañía los trata <strong>únicamente con su consentimiento específico</strong> y solo para prestar el Servicio. <strong>Nunca los usamos con fines publicitarios o de marketing, ni los vendemos a terceros.</strong></p>
      <hr class="divider" />
      <h2>1. Información que recopilamos</h2>
      <p>El Servicio recopila y trata la siguiente información.</p>
      <h3>a. Registros relacionados con la salud (datos sensibles — lo más importante)</h3>
      <ul>
        <li><strong>Registros de dosis</strong>: nombre del medicamento, dosis, vía (inyección/oral), fecha y hora, sitio de inyección, cómo se sintió, notas</li>
        <li><strong>Información de titulación</strong>: paso actual de la escala, historial de escalado</li>
        <li><strong>Registros de síntomas</strong>: tipo e intensidad de los efectos secundarios, fecha y hora</li>
        <li><strong>Registros de peso</strong>: valores de peso (almacenados internamente en kg) y momento de la medición</li>
        <li><strong>(Opcional) Métricas de apps de salud</strong>: peso, pasos, frecuencia cardíaca en reposo, sueño y energía activa leídos de Apple Salud o Android Health Connect, solo si concede permiso explícito</li>
      </ul>
      <p class="note">Todos estos registros son información <strong>que usted introduce o cuya lectura autoriza explícitamente</strong>. El Servicio nunca recopila información de salud sin su conocimiento.</p>
      <h3>b. Información de cuenta e identificadores</h3>
      <ul>
        <li>Como invitado: un identificador local generado automáticamente en su dispositivo. No se transmite a los servidores de la Compañía.</li>
        <li>(Opcional) Al iniciar sesión: información identificativa de su cuenta de Apple, Google o correo electrónico (identificador de cuenta, dirección de correo)</li>
      </ul>
      <h3>c. Información de suscripción y ajustes</h3>
      <ul>
        <li>Estado de la suscripción, identificador del producto, información de inicio y vencimiento</li>
        <li>Idioma de la app, unidad preferida (kg/lb), finalización de la incorporación</li>
        <li>Ajustes de recordatorios (notificaciones) y horas programadas</li>
      </ul>
      <p class="note">El Servicio no recopila nombres, números de teléfono, números de identificación nacional ni información identificativa similar.</p>
      <h2>2. Cómo recopilamos la información</h2>
      <ul>
        <li>Cuando usted introduce registros directamente en el Servicio</li>
        <li>Cuando consiente explícitamente la integración con Apple Salud / Health Connect, durante la lectura de esas métricas</li>
        <li>Cuando consiente iniciar sesión con Apple, Google o correo electrónico, durante la autenticación</li>
        <li>Al verificar el estado de la suscripción con las tiendas y el servicio de gestión de compras durante las compras dentro de la app</li>
      </ul>
      <h2>3. Finalidades del tratamiento</h2>
      <ol>
        <li>Almacenar y mostrar los registros de dosis, síntomas y peso</li>
        <li>Orientación sobre la próxima dosis y sugerencias de escalado (cálculos de referencia)</li>
        <li>Ofrecer visualizaciones como tendencias de peso y curvas estimadas de nivel del fármaco</li>
        <li>Generar informes en PDF para compartir con profesionales sanitarios</li>
        <li>Enviar notificaciones locales de dosis y escalado</li>
        <li>Sincronizar datos entre dispositivos para usuarios con sesión iniciada y restaurarlos tras reinstalar</li>
        <li>Verificar el estado de suscripción gratuita/Premium y gestionar los límites de funciones</li>
        <li>Proporcionar entorno multilingüe y preferencias del usuario</li>
        <li>Operar y mejorar el Servicio y atender consultas</li>
      </ol>
      <p class="note">La Compañía <strong>no utiliza los registros de salud con fines publicitarios, de elaboración de perfiles o de marketing, ni para decisiones automatizadas (como cambiar su dosis automáticamente).</strong></p>
      <h2>4. Conservación y eliminación</h2>
      <ol>
        <li><strong>El almacenamiento en el dispositivo es el modo predeterminado.</strong> Todos los registros se guardan en su dispositivo (SQLite), que es la fuente de verdad.</li>
        <li><strong>La sincronización en la nube es opcional (opt-in).</strong> Si no inicia sesión y usa el Servicio <strong>como invitado, sus registros nunca se transmiten a los servidores de la Compañía.</strong></li>
        <li>Para usuarios con sesión iniciada, los registros se conservan en la nube durante la prestación del Servicio.</li>
        <li>Cuando elimina un registro en la app, se elimina de su dispositivo y, al sincronizar, también de la nube.</li>
        <li>Si solicita la eliminación de su cuenta o de sus datos, los eliminaremos sin demora, salvo cuando la ley exija conservarlos.</li>
        <li>Desinstalar la app elimina los datos locales. La eliminación de los datos sincronizados en la nube debe solicitarse por separado.</li>
      </ol>
      <h2>5. Comunicación a terceros y encargados del tratamiento</h2>
      <p>Para prestar el Servicio, la Compañía encarga el tratamiento a los siguientes servicios externos o les transfiere información.</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Encargado / Tercero</th>
              <th>Finalidad</th>
              <th>Datos tratados</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Supabase</strong></td>
              <td>Autenticación y almacenamiento/sincronización de los datos de registro (<strong>solo con sesión iniciada</strong>)</td>
              <td>Identificador de cuenta, registros de dosis/síntomas/peso, ajustes</td>
            </tr>
            <tr>
              <td><strong>Apple / Google</strong> (inicio de sesión)</td>
              <td>Autenticación de inicio de sesión social</td>
              <td>Identificador de cuenta, dirección de correo</td>
            </tr>
            <tr>
              <td><strong>RevenueCat</strong></td>
              <td>Gestión y validación del estado de la suscripción</td>
              <td>Identificador y estado de la suscripción (<strong>no se transmiten registros de salud</strong>)</td>
            </tr>
            <tr>
              <td><strong>Apple App Store / Google Play</strong></td>
              <td>Procesamiento de pagos dentro de la app</td>
              <td>Información de pago (gestionada por cada tienda)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>La información de pago la gestionan directamente Apple y Google; la Compañía no almacena números de tarjeta ni otras credenciales de pago.</li>
        <li>La Compañía <strong>no vende sus registros de salud a terceros ni los facilita con fines publicitarios.</strong></li>
        <li>Si <strong>usa el Servicio como invitado, sus registros de salud no se transmiten a ningún servicio externo.</strong></li>
      </ul>
      <h2>6. Aviso sobre la integración con apps de salud</h2>
      <ol>
        <li>El Servicio <strong>lee</strong> métricas de Apple Salud o Android Health Connect únicamente si usted concede permiso explícito.</li>
        <li>La integración se utiliza solo para mostrar y registrar datos dentro del Servicio, y para ningún otro fin.</li>
        <li>Puede revocar el permiso de integración en cualquier momento en los ajustes del dispositivo (app Salud de iOS / Android Health Connect). Al hacerlo, la visualización de esas métricas puede quedar limitada.</li>
      </ol>
      <h2>7. Sus derechos</h2>
      <p>Puede ejercer los siguientes derechos en cualquier momento.</p>
      <ol>
        <li>Acceder, rectificar o eliminar sus registros de dosis, síntomas y peso</li>
        <li><strong>Exportar</strong> sus registros (informe PDF) con la función de exportación para profesionales sanitarios de la app</li>
        <li>Conceder o revocar permisos de notificaciones y de apps de salud (ajustes del dispositivo)</li>
        <li>Desvincular su cuenta y eliminarla</li>
        <li>Detener la sincronización en la nube (cerrar sesión y usar el Servicio solo en local)</li>
        <li>Retirar el consentimiento al tratamiento de información personal (incluidos los datos sensibles) y solicitar la suspensión del tratamiento</li>
      </ol>
      <p>Puede ejercer estos derechos mediante las funciones de la app o contactándonos en la dirección indicada abajo.</p>
      <h2>8. Medidas de seguridad</h2>
      <ol>
        <li>Se aplica seguridad a nivel de fila (RLS) en la base de datos para que solo pueda acceder a sus propios datos.</li>
        <li>La comunicación con servicios externos utiliza conexiones cifradas (HTTPS).</li>
        <li>Los registros se guardan de forma predeterminada en <strong>su dispositivo</strong>, lo que minimiza los datos transmitidos a la nube.</li>
      </ol>
      <h2>9. Contacto de privacidad</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Concepto</th>
              <th>Detalle</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Responsable</td>
              <td>CodeForge</td>
            </tr>
            <tr>
              <td>Contacto (correo)</td>
              <td><a href="mailto:admin@getcodeforge.dev">admin@getcodeforge.dev</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Para consultas de privacidad, reclamaciones o reparación, contáctenos en la dirección anterior.</p>
      <h2>10. Cambios en esta Política</h2>
      <p>Si esta Política cambia, anunciaremos los cambios con antelación en el Servicio o por otros medios determinados por la Compañía.</p>
      <p class="closing">Esta Política de privacidad entra en vigor el 30 de junio de 2026.</p>
    `,
  },
};
