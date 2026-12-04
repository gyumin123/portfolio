
/**
 * README 모달을 동적으로 생성하고 내용을 삽입한 후 엽니다.
 * @param {string} title - 모달 헤더에 표시될 제목 (예: "README.md")
 * @param {string} contentHtml - README 내용 HTML (마크다운 변환 결과)
 */
function openReadmeModal(title, contentHtml) {
    // 1. 이미 열려 있는 모달이 있다면 닫거나 무시
    if (document.getElementById('ReadmeModal')) return;

    // 2. 모달 컨테이너 생성 및 기본 설정
    const $readmeModal = document.createElement('div');
    $readmeModal.id = 'ReadmeModal';
    $readmeModal.className = 'modal'; // 배경 스크롤 잠금을 위해 'modal' 클래스 재사용

    // 3. 내부 컨테이너 (중앙 박스) 생성
    const $modalBox = document.createElement('div');
    $modalBox.className = 'modal-box'; // CSS에서 중앙 정렬 및 크기 지정

    // 4. 헤더 영역 생성 (색 분할)
    const $header = document.createElement('div');
    $header.className = 'header';

    const $title = document.createElement('span');
    $title.textContent = title;

    const $closeBtn = document.createElement('span');
    $closeBtn.className = 'close-readme'; // 닫기 버튼 클래스
    $closeBtn.id = 'closeReadme';
    $closeBtn.innerHTML = '&times;'; // 닫기 아이콘

    $header.appendChild($title);
    $header.appendChild($closeBtn);

    // 5. 내용 영역 생성 (색 분할)
    const $content = document.createElement('div');
    $content.className = 'content';
    $content.innerHTML = contentHtml; // 내용 삽입

    // 6. 요소 조합
    $modalBox.appendChild($header);
    $modalBox.appendChild($content);
    $readmeModal.appendChild($modalBox);

    // 7. DOM에 추가 및 열기
    document.body.appendChild($readmeModal);
    document.body.classList.add('modal-open');

    // 8. 이벤트 리스너 추가 (닫기 및 배경 클릭)
    $closeBtn.addEventListener('click', closeReadmeModal);
    $readmeModal.addEventListener('click', function(e) {
        if (e.target === $readmeModal) {
            closeReadmeModal();
        }
    });
}

// 9. README 모달 닫기 함수 (DOM에서 제거)
function closeReadmeModal() {
    const $readmeModal = document.getElementById('ReadmeModal');
    if ($readmeModal) {
        $readmeModal.remove(); // 요소를 DOM에서 완전히 제거
        document.body.classList.remove('modal-open');
    }
}

// ===============================================
// README 버튼 클릭 시 호출 로직 수정
// ===============================================

// DOMContentLoaded 내부에서 README 버튼 이벤트 설정
// ...
// README 버튼 처리 로직 (새로운 함수 정의)
const $readmeButtons = document.querySelectorAll('#projects .readMe');

$readmeButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        let readmeContent = '';
        let readmeTitle = 'README.md'; // 기본 제목
        // 박스 순서(index)가 아니라 박스 클래스로 구분 → 프로젝트 순서를 바꿔도 내용이 섞이지 않음
        const box = btn.closest('.box');
        const is = (name) => box.classList.contains(name);
        // 💡 인덱스에 따른 내용과 제목 설정
        if (is('bankscope')) {
            const titleElement = btn.closest('.box').querySelector('.project-title');
            readmeTitle = titleElement ? titleElement.textContent : 'BankScope: AI 기반 옴니채널 금융 플랫폼';

            readmeContent = `
                <p style="font-weight: bold; margin-bottom: 20px;">${readmeTitle}</p>
                <p style="color: #6a6a6a; margin-bottom: 20px;">2026.02 - 2026.08 (영남대학교 컴퓨터공학과 졸업작품 · 종합설계 캡스톤, 6인 팀 프로젝트 / PM)</p>
                
                <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Key Features</h4>
                <ul>
                    <li><strong>Two-Track 지능형 키오스크:</strong> AI 예측 분석(Random Forest)을 통한 방문 목적 자동 분류 및 계층형(Tree) 직접 접수를 동시 지원하여 고객을 최적의 창구로 배정합니다.</li>
                    <li><strong>초개인화 AI 상품 추천:</strong> 누적된 금융 거래 데이터를 바탕으로 협업 필터링(Cosine Similarity) 모델을 적용해 맞춤형 금융 상품을 큐레이션합니다.</li>
                    <li><strong>직원용 워크스페이스 & Mini-ERP:</strong> 키오스크 대기열을 REST API 기반으로 안전하게 연동하고, 대시보드를 통해 직원 업무 통계와 지점 현황을 시각화하여 효율적인 인력 배치를 지원합니다.</li>
                    <li><strong>하이브리드 보안 및 인증:</strong> 비밀번호는 BCrypt 단방향 해시로, 주민등록번호 등 민감 정보는 AES-256 양방향 대칭키로 분리 암호화했습니다. 또한 동적 솔팅(Dynamic Salting)이 적용된 이메일 인증과 외부 Open API 기반 SMS 인증으로 보안성을 높였습니다.</li>
                </ul>

                <h4>Development Focus</h4>
                <p>영남대학교 컴퓨터공학과 4학년 종합설계 과제로, 단순한 학부 수준을 넘어 실제 시중 은행 IT 환경에 부합하는 견고한 아키텍처를 설계하는 데 집중했습니다. 6인 팀의 PM으로서 프로젝트 관리와 API 설계를 총괄했습니다. Nginx 리버스 프록시를 활용해 메인 비즈니스 로직(Spring Boot)과 AI/ML 로직(FastAPI) 서버를 분리하는 마이크로서비스 구조를 구축해, 각 언어와 프레임워크의 장점을 살렸습니다. 또한, 금융 도메인 특유의 복잡한 통계 쿼리와 다중 테이블 JOIN 성능을 최적화하기 위해 MyBatis를 채택했고, 트랜잭션으로 데이터의 원자성을 보장하는 한편 다단계 입력값 검증(Validation)으로 비정상적인 요청을 차단했습니다.</p>

                <h4>Tech Stack</h4>
                <p><strong>Frontend:</strong> React.js, Android Studio (Java/Kotlin)<br>
                <strong>Backend:</strong> Java, Spring Boot, MyBatis, MySQL, FastAPI<br>
                <strong>AI/Data:</strong> Python, Scikit-learn, Pandas<br>
                <strong>Infra & Security:</strong> GCP, Nginx, Bcrypt, AES-256</p>
            `;
        } else if (is('Road')) {
            const titleElement = btn.closest('.box').querySelector('.project-title');
            readmeTitle = titleElement ? titleElement.textContent : 'CORS: Connecting Style to RoadShop';

            readmeContent =`
                <p style="font-weight: bold; margin-bottom: 20px;">${readmeTitle}</p>
                <p style="color: #6a6a6a; margin-bottom: 20px;">2026.01.03 - 2026.02.09 (코리아 AI아카데미(구 코리아 IT 아카데미), 3인 팀 프로젝트)</p>

                <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Deployment URL</h4>
                <p><a href="https://cors.gmpark.dev" target="_blank">https://cors.gmpark.dev</a></p>

                <h4>Summary</h4>
                <p>자사몰 구축 인프라가 부족한 <strong>소규모 로드샵</strong>의 오프라인 상품을 온라인으로 연결하는 중개 플랫폼입니다. 일반 사용자와 매장 점주(판매자)의 기능을 분리하고, 온라인 결제와 오프라인 매장 예약을 함께 제공합니다. 저는 프로젝트 초기 구조와 회원·인증, 고객·판매자 기능, 주문 이후 처리를 맡았습니다.</p>

                <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">1. 프로젝트 초기 구조와 회원·인증</h4>
                <ul>
                    <li><strong>Spring Boot + Thymeleaf + MyBatis(MariaDB)</strong>로 프로젝트를 처음 세웠습니다.</li>
                    <li>로그인·회원가입, <strong>BCrypt</strong> 비밀번호 암호화, 비밀번호 재설정을 구현했습니다. 비밀번호는 '찾기' 대신 '재설정' 방식으로 바꿨습니다.</li>
                    <li><strong>카카오·네이버 소셜 로그인(OAuth)</strong>을 연동했습니다.</li>
                    <li><strong>권한 접근 제어</strong>: 사용자와 판매자가 상대방 전용 페이지에 접근하면 막고 리다이렉트하도록 모든 컨트롤러에 검증을 넣었습니다. 판매자 쪽은 직원 등급(레벨)마다 매장 삭제·환불 승인 권한을 나눴고, 사이트 관리자 로그인도 만들었습니다.</li>
                </ul>

                <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">2. 고객 쪽 기능</h4>
                <ul>
                    <li><strong>매장 예약:</strong> 예약 테이블을 설계하고, 상품 페이지에서 단일 상품도 예약할 수 있게 했습니다. 지난 날짜는 선택할 수 없고, 대기 상태에서만 취소할 수 있습니다.</li>
                    <li><strong>마이페이지 전체:</strong> 회원정보·주소 수정, 관심 매장·찜한 상품 CRUD, 구매 내역, 포인트 확인, 회원 탈퇴</li>
                    <li><strong>상품·매장 목록:</strong> 페이지네이션을 넣고, 사용자 주소를 기준으로 같은 지역 매장을 추천합니다.</li>
                    <li><strong>주변 매장 지도:</strong> 카카오맵 API로 사용자 주소를 좌표로 바꾸고, 내 위치 커스텀 마커와 주변 매장 마커를 표시했습니다.</li>
                    <li><strong>반응형 UI:</strong> 모바일 전용 헤더·푸터 fragment를 만들고, 메인·마이페이지·로그인을 반응형으로 바꿨습니다.</li>
                </ul>

                <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">3. 판매자(점주) 쪽 기능</h4>
                <ul>
                    <li><strong>판매자 메인:</strong> 판매 내역 테이블과 상태 변경, 등록 상품 수정·수정 취소, 카테고리 검증</li>
                    <li>직원 관리(등록·수정), 매출 흐름 그래프 페이지, 매장 삭제 API</li>
                    <li>상품·매장 등록 시 유효성 검사와 데이터 정규화(<strong>Validator</strong>)</li>
                </ul>

                <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">4. 주문 이후 처리</h4>
                <ul>
                    <li><strong>구매 확정 → 환불 요청 → 승인·거절</strong> 흐름을 상태값으로 나눠 구현했습니다. 환불이 거절되면 매장 문의로 안내하고 구매 확정으로 처리합니다.</li>
                    <li>배송 중 상태와 운송장 등록, 주문 취소·거절 과정을 세분화했습니다.</li>
                </ul>

                <h4>Tech Stack</h4>
                <p>Java, Spring Boot, Thymeleaf, MyBatis, MariaDB, BCrypt, Kakao·Naver OAuth, Kakao Map API, Toss Payments API</p>
            `;

        } else if (is('tirecast')) {
            const titleElement = btn.closest('.box').querySelector('.project-title');
            readmeTitle = titleElement ? titleElement.textContent : 'TireCast: AI 타이어 안전 진단 서비스';

            readmeContent = `
        <p style="font-weight: bold; margin-bottom: 20px;">${readmeTitle}</p>
        <p style="color: #6a6a6a; margin-bottom: 20px;">2026.07 (영남대학교 2026 AI부트캠프 · A-STEP AI 서비스 중급, 1인 개인 프로젝트)</p>

        <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Deployment URL</h4>
        <p><a href="https://tirecast.gmpark.dev/" target="_blank">https://tirecast.gmpark.dev</a></p>

        <h4>Background</h4>
        <p>타이어는 차량에서 지면과 닿는 유일한 부품이지만 가장 점검받지 못하는 부품입니다. 운전자는 <strong>진단의 단절</strong>(마모·크랙·부풀음을 비전문가가 판별하기 어려움)과 <strong>데이터의 단절</strong>(마모 타이어 + 폭우 = 수막현상처럼 결함과 기상 조건이 결합될 때의 위험을 알려주는 서비스가 없음)이라는 두 문제에 노출되어 있습니다. TireCast는 사진 한 장으로 결함을 진단하고 현재 위치의 날씨와 교차 분석해 <em>"오늘은 대중교통을 이용하세요"</em> 같은 즉각적인 행동 지침을 제공합니다.</p>

        <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Key Features</h4>
        <ul>
            <li><strong>AI 결함 탐지:</strong> 커스텀 학습한 <strong>YOLOv8</strong> 모델로 트레드 마모(tr)·측면 크랙(cut)·부풀음(CBU)·비드 손상(bead_damage) 4종을 탐지하고 바운딩 박스가 그려진 결과 이미지를 반환합니다.</li>
            <li><strong>기상 융합 인사이트:</strong> 탐지 결과와 <strong>Open-Meteo</strong> 실시간 기온·강수량, 역지오코딩 위치명을 자체 규칙 기반 알고리즘으로 교차 분석해 3단계 위험도(안전/경고/위험)와 한국어 행동 지침을 산출합니다.</li>
            <li><strong>모바일 촬영 진단:</strong> 카메라 촬영·갤러리 업로드를 지원하며, 브라우저에서 640px로 자동 리사이징해 전송량을 줄이고 GPS 좌표를 함께 수집합니다(위치 거부 시 서울 좌표로 폴백).</li>
            <li><strong>진단 히스토리:</strong> 월별 아코디언 그룹핑, 상태 필터, <strong>커서 기반 무한 로딩</strong>을 적용했으며 상세 모달에서 진단 당시의 이미지·날씨·위치까지 그대로 확인할 수 있습니다.</li>
            <li><strong>모델 핫리로드:</strong> <code>models/best.pt</code>를 교체하면 서버 재시작 없이 다음 추론부터 새 모델이 적용됩니다.</li>
        </ul>

        <h4>Architecture</h4>
        <ul>
            <li>무거운 텐서 연산을 담당하는 <strong>Flask 추론 서버</strong>와 웹 로직을 담당하는 <strong>Spring Boot</strong>를 프로세스 단위로 분리해 AI 서버 장애가 웹 서비스로 전파되지 않도록 격리했습니다.</li>
            <li>Flask 서버는 <code>127.0.0.1</code>에 바인딩해 외부 접근을 원천 차단하고, Spring Boot만 <strong>Nginx 리버스 프록시 + Cloudflare</strong>를 통해 노출됩니다.</li>
            <li>DB 데몬이 필요 없는 파일 기반 <strong>SQLite</strong>를 채택해 저사양 단일 GCP VM에서 운영 비용을 최소화했습니다.</li>
            <li>인증은 <strong>BCrypt</strong> 해시 + 세션 방식으로 처리했습니다.</li>
        </ul>

        <h4>Tech Stack</h4>
        <p><strong>Backend:</strong> Java, Spring Boot, Thymeleaf(SSR), JPA, SQLite<br>
        <strong>AI:</strong> Python, Flask, YOLOv8(Ultralytics), PyTorch(CPU)<br>
        <strong>Infra:</strong> GCP, Nginx, Cloudflare, Linux(Ubuntu), systemd</p>
    `;
        }
        else if (is('lunch')) {
            const titleElement = btn.closest('.box').querySelector('.project-title');
            readmeTitle = titleElement ? titleElement.textContent : 'README.md';

            readmeContent = `
                    <p style="font-weight: bold; margin-bottom: 20px;">${readmeTitle}</p>
                    <p style="color: #6a6a6a; margin-bottom: 20px;">2025.11.21 - 2025.11.26 (코리아 AI아카데미, 4인 팀 프로젝트)</p>
                    <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Deployment URL</h4>
                    <p><a href="https://whatdoieatforlunch.vercel.app/" target="_blank">https://whatdoieatforlunch.vercel.app/</a></p>
                    <h4>Summary</h4>
                    <ul>
                        <li>공공데이터 API를 활용한 점심 메뉴 추천 웹사이트입니다.</li>
                        <li>기술 스택: HTML, CSS, JS (순수 자바스크립트)</li>
                    </ul>
                    <h4>Background</h4>
                    <p>매일 반복되는 점심 메뉴 고민에서 착안해 개발했습니다.</p>
                `;
        }
        else if (is('programmers')) {
            readmeContent =`
                 <p style="font-weight: bold; margin-bottom: 20px;">프로그래머스 UI/UX 클론 코딩</p>
            <p style="color: #6a6a6a; margin-bottom: 20px;">2025.12.08 - 2025.12.09 (1인 개인 프로젝트)</p>
                <h4>Summary</h4>
                <ul>
             <li><strong>React + Vite</strong> 환경에서 <strong>프로그래머스 메인 페이지의 UI/UX를 클론</strong>하며 React 기반 개발 경험을 쌓은 프로젝트입니다.</li>
             <li><strong>기술 스택:</strong> React + Vite, CSS Modules, React Router DOM</li>
                </ul>
                <h4>Background</h4>
            <p>React 환경에서 Vite를 활용한 개발 과정을 경험하고, 컴포넌트 기반 UI 설계와 CSS 모듈화를 연습하여 React의 기본기를 다지기 위해 진행했습니다.</p>
                    <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Key Implementations and Learnings</h4>
                <ul>
            <li><strong>Vite</strong> 환경에서 빠른 개발 서버와 HMR(Hot Module Replacement) 등 모던 빌드 도구의 이점을 체감했습니다.</li>
            <li><strong>CSS Modules</strong>로 스타일 충돌을 막고, 컴포넌트별로 스타일을 캡슐화했습니다.</li>
            <li>프로그래머스의 핵심 UI 레이아웃을 컴포넌트 단위로 나눠 재사용성과 유지보수성을 높였습니다.</li>
            <li>기본 Hooks로 클론 UI의 간단한 상태와 생명주기를 직접 관리했습니다.</li>
             <li>React Router DOM으로 페이지 이동을 처리하고 애플리케이션의 기본 구조를 구성했습니다.</li>
                </ul>`;
        } else if ( is('townsignal')) {
            readmeTitle = box.querySelector('.project-title').textContent;

            readmeContent = `
        <p style="font-weight: bold; margin-bottom: 20px;">TownSignal: ${readmeTitle}</p>
        <p style="color: #6a6a6a; margin-bottom: 20px;">2026.09 - 2026.12 (5인 팀 프로젝트 / 팀장)</p>

        <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Award</h4>
        <p>🏆 <strong>2026 Y.A.B 해커톤 대회 장려상</strong> 수상 (2026.11.29)</p>
        <div class="award-photos">
            <img src="/assets/images/townsignal/21.jpeg" alt="2026 Y.A.B 해커톤 대회 장려상 상패" style="aspect-ratio: 4 / 3; flex-grow: 4;" draggable="false">
            <img src="/assets/images/townsignal/22.jpeg" alt="2026 Y.A.B 해커톤 대회 장려상 시상식" style="aspect-ratio: 3 / 4; flex-grow: 2.25;" draggable="false">
        </div>

        <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Deployment URL</h4>
        <p><a href="https://town-signal.vercel.app/" target="_blank">https://town-signal.vercel.app</a></p>

        <h4>Summary</h4>
        <p>서울의 청년 예비창업자가 나이·자본금·업종을 입력하면, 받을 수 있는 지원금을 자치구별로 계산해 <strong>가용 예산</strong>을 구하고 그 예산 안에서 창업 후보 행정동을 추천하는 서비스입니다. 저는 <strong>팀장</strong>으로서 설계·문서를 총괄하고 백엔드·배포, 지원사업 데이터, 모델 학습을 맡았습니다.</p>

        <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">1. 팀장: 설계와 문서 총괄</h4>
        <ul>
            <li>타운시그널 전체 명세(v2.7까지), API 명세, 시스템 구조, DB 스키마·ERD, 기술 스택·결정 기록을 작성하고 관리했습니다.</li>
            <li><strong>Spring → FastAPI</strong>: 자격요건 평가 코드를 배치와 API가 함께 쓰도록 전환했습니다.</li>
            <li><strong>MySQL → PostgreSQL</strong>: jsonb로 조건 트리를 저장하고, PERCENTILE_CONT로 p10·p50·p90을 계산하기 위해 전환했습니다.</li>
            <li>모델 서빙 서버와 Redis는 두지 않고, 회원 기능은 빼고 localStorage로 대신해 구조를 단순하게 유지했습니다.</li>
            <li>수행계획서 v1.1·v1.2를 고쳐 서비스 흐름, 지표와 화면을 잇는 표, 성능 목표를 다시 정리했습니다.</li>
            <li>멘토링 피드백을 반영하고, 최종 발표 체크리스트·스크립트·예상 질문을 정리했습니다.</li>
        </ul>

        <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">2. 백엔드와 배포</h4>
        <ul>
            <li>서버 구조 설계: <strong>FastAPI</strong>(동기 SQLAlchemy 2.0) + common/batch/api 분리</li>
            <li>배포 구성: <strong>AWS EC2</strong>(시드니) + <strong>ECR</strong> + <strong>Docker Compose</strong>. Vercel의 <code>/api</code> rewrites로 프론트와 연결하고, CI를 통과하면 자동 배포되도록 했습니다.</li>
            <li>추천 API 응답 시간을 측정해 평균 <strong>0.77초</strong>(목표 1초)를 확인했습니다.</li>
        </ul>

        <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">3. 지원사업 → 가용 예산 (서비스 핵심)</h4>
        <ul>
            <li>지원사업 seed 적재 작업 <code>load_support_seed</code>를 만들었습니다.</li>
            <li>서울 구청 현금 지원 공고를 직접 구조화·검수했습니다. 통합공고 26건을 정리해 혜택 유형 칼럼을 만들고, "그 밖의 지원" API·화면을 추가했습니다.</li>
            <li>거주 구(선택) 입력을 설계·구현해 '○○구 거주' 조건을 판정하도록 했습니다.</li>
            <li>대시보드 "청년 창업 지원 일정"을 만들었습니다. 마감된 공고는 내년 모집 예상 순으로 보여 줍니다.</li>
        </ul>

        <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">4. 모델 학습</h4>
        <ul>
            <li>매출 모델(A) v1을 직접 학습했습니다. <strong>XGBoost 분위수 회귀</strong>(p10·p50·p90)에 범위 보정을 더해 R² 0.933, 예상 매출 범위 적중률 75.0%(보정 전 72.4%)를 얻었습니다.</li>
            <li>영업 유지 모델의 출력을 개월 분위수(대부분 외삽)에서 <strong>1·3년 생존 확률</strong>로 바꿨고, 예측값과 실제값의 차이가 3%p 이내입니다.</li>
            <li>종합점수 가중치를 <strong>백테스트</strong>로 다시 정했습니다. 0.4·0.4·0.2 → 0.6·0.3·0.1로 바꿔 순위 상관 0.79 → 0.94, 상위 20% 적중률 86.6%가 됐습니다.</li>
        </ul>

        <h4>Tech Stack</h4>
        <p><strong>Frontend:</strong> React 18, Vite 6, react-router-dom, Leaflet, d3-geo<br>
        <strong>Backend:</strong> Python 3.11, FastAPI, SQLAlchemy 2.0, PostgreSQL 16<br>
        <strong>ML:</strong> XGBoost, scikit-survival<br>
        <strong>Infra:</strong> Vercel, AWS EC2·ECR, Docker Compose, GitHub Actions</p>
    `;
        } else {
            const titleElement = btn.closest('.box').querySelector('.project-title');
            readmeTitle = titleElement ? titleElement.textContent : '개인 포트폴리오 웹사이트';

            readmeContent =`
                <p style="font-weight: bold; margin-bottom: 20px;">${readmeTitle}</p>
                <p style="color: #6a6a6a; margin-bottom: 20px;">2026.01 - 2026.12 (1인 개인 프로젝트)</p>
                
                <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Deployment URL</h4>
                <p><a href="https://www.gmpark.dev/" target="_blank">https://www.gmpark.dev/</a></p>

                <h4>Summary</h4>
                <ul>
                    <li>개발자로서의 역량과 작업물을 직관적으로 보여주기 위해 기획부터 배포까지 전 과정을 직접 수행한 <strong>개인 포트폴리오 웹사이트</strong>입니다.</li>
                    <li><strong>Spring Boot</strong>와 <strong>Thymeleaf</strong>를 이용하여 백엔드 아키텍처 및 서버 사이드 렌더링(SSR) 환경을 구축했습니다.</li>
                    <li>무거운 프론트엔드 라이브러리에 의존하지 않고 <strong>순수 HTML, CSS, Vanilla JS</strong>만을 활용하여 반응형 웹과 동적 UI를 직접 구현했습니다.</li>
                </ul>

                <h4>Deployment & Infrastructure</h4>
                <ul>
                    <li>클라우드(GCP) <strong>Ubuntu 리눅스 환경</strong>에 프로젝트를 배포하고 <code>systemd</code>를 통해 백그라운드에서 계속 실행되는 운영 환경을 구성했습니다.</li>
                    <li><strong>Nginx 리버스 프록시</strong>를 설정하여 외부 도메인 요청을 내부 톰캣 서버(8081 포트)로 안전하게 포워딩하는 인프라를 구축했습니다.</li>
                </ul>

                <h4>Tech Stack</h4>
                <p>Java, Spring Boot, Thymeleaf, HTML5, CSS3, Nginx, Linux(Ubuntu)</p>
            `;
        }

        // 💡 동적 생성 함수 호출
        openReadmeModal(readmeTitle, readmeContent);
    });
});
// ...