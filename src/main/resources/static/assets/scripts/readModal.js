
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
        // 💡 인덱스에 따른 내용과 제목 설정
        if (index === 0) {
            const titleElement = btn.closest('.box').querySelector('.project-title');
            readmeTitle = titleElement ? titleElement.textContent : 'BankScope: AI 기반 옴니채널 금융 플랫폼';

            readmeContent = `
                <p style="font-weight: bold; margin-bottom: 20px;">${readmeTitle}</p>
                <p style="color: #6a6a6a; margin-bottom: 20px;">2026.03 - 2026.06 (영남대학교 컴퓨터공학과 종합설계 캡스톤, 6인 팀 프로젝트 / PM)</p>
                
                <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Key Features</h4>
                <ul>
                    <li><strong>Two-Track 지능형 키오스크:</strong> AI 예측 분석(Random Forest)을 통한 방문 목적 자동 분류 및 계층형(Tree) 직접 접수를 동시 지원하여 고객을 최적의 창구로 배정합니다.</li>
                    <li><strong>초개인화 AI 상품 추천:</strong> 누적된 금융 거래 데이터를 바탕으로 협업 필터링(Cosine Similarity) 모델을 적용해 맞춤형 금융 상품을 큐레이션합니다.</li>
                    <li><strong>직원용 워크스페이스 & Mini-ERP:</strong> 키오스크 대기열을 REST API 기반으로 안전하게 연동하고, 대시보드를 통해 직원 업무 통계와 지점 현황을 시각화하여 효율적인 인력 배치를 지원합니다.</li>
                    <li><strong>하이브리드 보안 및 인증:</strong> 비밀번호는 Bcrypt 단방향 해시로, 주민등록번호 등 민감 정보는 AES-256 양방향 대칭키로 분리 암호화했습니다. 또한 동적 솔팅(Dynamic Salting)이 적용된 이메일 인증과 외부 Open API 기반 SMS 인증으로 보안성을 극대화했습니다.</li>
                </ul>

                <h4>Development Focus</h4>
                <p>영남대학교 컴퓨터공학과 4학년 종합설계 과제로, 단순한 학부 수준을 넘어 실제 시중 은행 IT 환경에 부합하는 견고한 아키텍처를 설계하는 데 집중했습니다. 6인 팀의 PM이자 CTO로서 전체적인 프로젝트 매니징과 API 설계를 총괄했습니다. Nginx 리버스 프록시를 활용해 메인 비즈니스 로직(Spring Boot)과 AI/ML 로직(FastAPI) 서버를 분리하는 마이크로서비스 구조를 구축하여 각 생태계의 장점을 극대화했습니다. 또한, 금융 도메인 특유의 복잡한 통계 쿼리와 다중 테이블 JOIN 성능을 최적화하기 위해 MyBatis를 전략적으로 채택하였으며, 데이터의 원자성 보장과 다단계 검증(Validation) 로직을 통해 악의적인 접근을 원천 차단했습니다.</p>

                <h4>Tech Stack</h4>
                <p><strong>Frontend:</strong> React.js, Android Studio (Java/Kotlin)<br>
                <strong>Backend:</strong> Java, Spring Boot, MyBatis, MySQL, FastAPI<br>
                <strong>AI/Data:</strong> Python, Scikit-learn, Pandas<br>
                <strong>Infra & Security:</strong> GCP, Nginx, Bcrypt, AES-256</p>
            `;
        } else if (index === 1) {
            const titleElement = btn.closest('.box').querySelector('.project-title');
            readmeTitle = titleElement ? titleElement.textContent : 'CORS: Connecting Style to RoadShop';

            readmeContent =`
                <p style="font-weight: bold; margin-bottom: 20px;">${readmeTitle}</p>
                <p style="color: #6a6a6a; margin-bottom: 20px;">2026.01 - 2026.02 (3인 팀 프로젝트)</p>
                
                <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Key Features</h4>
                <ul>
                    <li><strong>Dual-Track System:</strong> 일반 사용자(Customer)와 매장 점주(Owner)의 <strong>권한과 기능을 철저히 분리</strong>하여 설계 (Security Role 기반 접근 제어)</li>
                    <li><strong>Hybrid Commerce:</strong> 온라인 상품 결제(Payment)뿐만 아니라 오프라인 매장 방문을 위한 <strong>실시간 예약 시스템(Reservation)</strong> 동시 구현</li>
                    <li><strong>Owner Dashboard:</strong> 점주 전용 페이지를 구축하여 상품 관리 및 매출/예약 추이를 시각화한 <strong>통계 그래프(OwnerGraph)</strong> 제공</li>
                    <li><strong>Personalized Logic:</strong> 사용자 활동 기반의 <strong>취향 맞춤 매장 추천(RecommendedShop)</strong> 기능 탑재</li>
                </ul>

                <h4>Development Focus</h4>
                <p>단순한 쇼핑몰을 넘어 <strong>예약</strong>과 <strong>통계</strong> 기능이 포함된 복합 플랫폼입니다. 기능별(회원, 쇼핑, 결제, 예약, 관리자)로 Controller를 명확히 모듈화하여 유지보수성을 높이는 데 주력했습니다.</p>

                <h4>Tech Stack</h4>
                <p>Java, Spring Boot, Spring Security, JPA, MySQL, Thymeleaf, Toss Payments API</p>
            `;

        } else if (index === 2) {
            const titleElement = btn.closest('.box').querySelector('.project-title');
            readmeTitle = titleElement ? titleElement.textContent : 'TireCast: AI 타이어 안전 진단 서비스';

            readmeContent = `
        <p style="font-weight: bold; margin-bottom: 20px;">${readmeTitle}</p>
        <p style="color: #6a6a6a; margin-bottom: 20px;">2026.07 (1인 프로젝트)</p>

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
        else if (index === 3) {
            const titleElement = btn.closest('.box').querySelector('.project-title');
            readmeTitle = titleElement ? titleElement.textContent : 'README.md';

            readmeContent = `
                    <p style="font-weight: bold; margin-bottom: 20px;">${readmeTitle}</p>
                    <p style="color: #6a6a6a; margin-bottom: 20px;">2025.11 - 2025.12 (4인 팀 프로젝트)</p>
                    <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Deployment URL</h4>
                    <p><a href="https://whatdoieatforlunch.vercel.app/" target="_blank">https://whatdoieatforlunch.vercel.app/</a></p>
                    <h4>Summary</h4>
                    <ul>
                        <li>공공데이터 API를 활용한 점심 메뉴 추천 웹사이트입니다.</li>
                        <li>기술 스택: HTML, CSS, JS (순수 자바스크립트)</li>
                    </ul>
                    <h4>Background</h4>
                    <p>점심 메뉴 선택의 어려움에서 착안하여 개발하였습니다..</p>
                `;
        }
        else if (index === 4) {
            readmeContent =`
                 <p style="font-weight: bold; margin-bottom: 20px;">프로그래머스 UI/UX 클론 코딩</p>
            <p style="color: #6a6a6a; margin-bottom: 20px;">2025.12.8 - 2025.12.09 (1인 프로젝트)</p>
                <h4>Summary</h4>
                <ul>
             <li>**React + Vite** 환경을 이용해 **프로그래머스 메인 페이지의 UI/UX를 클론**하며 리액트 기반 개발 경험을 쌓은 프로젝트입니다.</li>
             <li>**기술 스택:** React + Vite, CSS Modules, React Router DOM</li>
                </ul>
                <h4>Background</h4>
            <p>React 환경에서 Vite를 활용한 개발 과정을 경험하고, 컴포넌트 기반 UI 설계와 CSS 모듈화를 연습하여 리액트의 기본기를 다지고자 진행하였습니다.</p>
                    <h4 style="border-bottom: 1px solid #ddd; padding-bottom: 5px;">Key Implementations and Learnings</h4>
                <ul>
            <li>Vite 환경**에서 빠른 개발 서버 경험과 HMR(Hot Module Replacement) 등의 모던 빌드 도구 이점을 체감함.</li>
            <li>CSS Modules**를 사용하여 스타일 충돌을 방지하고, 컴포넌트별 스타일 캡슐화를 구현함.</li>
            <li>프로그래머스 핵심 UI 레이아웃을 컴포넌트 단위로 분리하여 재사용성과 유지보수성을 높여 구성함.</li>
            <li>기본 Hooks를 활용하여 클론 UI 내부의 간단한 상태 관리 및 생명주기를 제어해 봄.</li>
             <li>React Router DOM으로 간단한 페이지 이동 처리와 애플리케이션의 기본 구조를 구축함.</li>
                </ul>`;
        } else if ( index === 8) {

        } else {
            const titleElement = btn.closest('.box').querySelector('.project-title');
            readmeTitle = titleElement ? titleElement.textContent : '개인 포트폴리오 웹사이트';

            readmeContent =`
                <p style="font-weight: bold; margin-bottom: 20px;">${readmeTitle}</p>
                <p style="color: #6a6a6a; margin-bottom: 20px;">2026.02 (1인 프로젝트)</p>
                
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
                    <li>클라우드(GCP) <strong>Ubuntu 리눅스 환경</strong>에 프로젝트를 배포하고 <code>systemd</code>를 통해 백그라운드 무중단 운영 환경을 세팅했습니다.</li>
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