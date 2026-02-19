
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
        } else if (index === 1) {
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
        } else if ( index === 2) {
            const titleElement = btn.closest('.box').querySelector('.project-title');
            readmeTitle = titleElement ? titleElement.textContent : 'CORS: Connecting Style to RoadShop';

            readmeContent =`
                <p style="font-weight: bold; margin-bottom: 20px;">${readmeTitle}</p>
                <p style="color: #6a6a6a; margin-bottom: 20px;">2026.01 - 2026.02 (팀 프로젝트)</p>
                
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