

let slideIndex = 1;
let isAnimating = false;

const $imgModal = document.getElementById('imgModal');
const $modalContent = $imgModal ? $imgModal.querySelector('.modal-content') : null;
const $closeBtn = document.getElementById('closeBtn');
const $prevBtn = document.getElementById('prevBtn');
const $nextBtn = document.getElementById('nextBtn');
const $sliderControls = $imgModal ? $imgModal.querySelector('.slider-controls') : null;

// 슬라이드 컨테이너 생성
const $slideContainer = document.createElement('div');
$slideContainer.className = 'slide-container';

const $slideCounter = document.createElement('span');
$slideCounter.className = 'slide-counter';

if ($sliderControls && $prevBtn) {
    $sliderControls.insertBefore($slideCounter, $prevBtn.nextSibling);
}

/**
 * 슬라이드를 전환하고 번호를 업데이트합니다.
 */
function showSlides(n, direction = 'next') {
    if (isAnimating) return;

    const slides = $slideContainer.querySelectorAll('.slides');
    const totalSlides = slides.length;

    if (totalSlides === 0) {
        $slideCounter.textContent = '';
        return;
    }

    const prevIndex = slideIndex;

    // 인덱스 경계 처리
    if (n > totalSlides) {
        slideIndex = 1;
    } else if (n < 1) {
        slideIndex = totalSlides;
    } else {
        slideIndex = n;
    }

    // 슬라이드 번호 업데이트
    $slideCounter.textContent = `${slideIndex} / ${totalSlides}`;

    // 첫 표시 시에는 애니메이션 없이
    if (prevIndex === slideIndex) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[slideIndex - 1].classList.add('active');
        return;
    }

    isAnimating = true;

    const currentSlide = slides[prevIndex - 1];
    const nextSlide = slides[slideIndex - 1];

    // ⭐ 핵심: 다음 슬라이드를 absolute로 준비 (active 클래스 제거 상태)
    nextSlide.classList.remove('active');
    nextSlide.style.position = 'absolute';
    nextSlide.style.opacity = '1';
    nextSlide.style.pointerEvents = 'auto';

    // 애니메이션 클래스 추가
    if (direction === 'next') {
        currentSlide.classList.add('slide-out-left');
        nextSlide.classList.add('slide-in-right');
    } else {
        currentSlide.classList.add('slide-out-right');
        nextSlide.classList.add('slide-in-left');
    }

    // 애니메이션 완료 후 정리
    setTimeout(() => {
        // 이전 슬라이드 완전히 숨김
        currentSlide.classList.remove('active', 'slide-out-left', 'slide-out-right');
        currentSlide.style.position = 'absolute';
        currentSlide.style.opacity = '0';
        currentSlide.style.pointerEvents = 'none';

        // 새 슬라이드를 active로 전환 (relative positioning)
        nextSlide.classList.remove('slide-in-left', 'slide-in-right');
        nextSlide.classList.add('active');
        nextSlide.style.position = '';
        nextSlide.style.opacity = '';
        nextSlide.style.pointerEvents = '';

        isAnimating = false;
    }, 400);
}

function plusSlides(n) {
    const direction = n > 0 ? 'next' : 'prev';
    showSlides(slideIndex + n, direction);
}

function openImageModal(images) {
    // 기존 슬라이드 제거
    const existingSlides = $slideContainer.querySelectorAll('.slides');
    existingSlides.forEach(slide => slide.remove());

    // 슬라이드 컨테이너가 modal-content에 없으면 추가
    if (!$slideContainer.parentElement) {
        $modalContent.insertBefore($slideContainer, $sliderControls);
    }

    // 새로운 이미지 슬라이드 생성
    images.forEach((imgSrc, index) => {
        const img = document.createElement('img');
        img.className = 'slides';
        img.src = imgSrc;
        img.alt = `slide${index + 1}`;
        $slideContainer.appendChild(img);
    });

    $imgModal.style.display = 'block';
    document.body.classList.add('modal-open');

    slideIndex = 1;
    isAnimating = false;
    showSlides(1);
}

function closeModal() {
    $imgModal.style.display = 'none';
    document.body.classList.remove('modal-open');
    slideIndex = 1;
    isAnimating = false;
}

/**
 * 이미지 모달 버튼을 초기화하는 재사용 가능한 함수
 * @param {string} containerSelector - 버튼들을 포함하는 컨테이너의 CSS 셀렉터
 * @param {string} buttonSelector - 이미지 로드 버튼의 CSS 셀렉터
 * @param {Function} getImagesCallback - 버튼 인덱스를 받아 이미지 배열을 반환하는 콜백 함수
 */
function initImageModalButtons(containerSelector, buttonSelector, getImagesCallback) {
    const container = document.querySelector(containerSelector);
    if (!container) {
        console.warn(`컨테이너를 찾을 수 없습니다: ${containerSelector}`);
        return;
    }

    const buttons = container.querySelectorAll(buttonSelector);

    buttons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const images = getImagesCallback(index, btn);
            if (images && images.length > 0) {
                openImageModal(images);
                console.log(`이미지 모달 열림 (인덱스: ${index})`);
            } else {
                console.warn(`이미지를 찾을 수 없습니다 (인덱스: ${index})`);
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // 모달 기본 이벤트 설정
    $closeBtn.addEventListener('click', closeModal);

    $imgModal.addEventListener('click', function(e) {
        if (e.target === $imgModal) {
            closeModal();
        }
    });

    if ($prevBtn) {
        $prevBtn.addEventListener('click', () => plusSlides(-1));
    }
    if ($nextBtn) {
        $nextBtn.addEventListener('click', () => plusSlides(1));
    }

    // 키보드 지원
    document.addEventListener('keydown', function(e) {
        if ($imgModal.style.display === 'block') {
            if (e.key === 'ArrowLeft') plusSlides(-1);
            else if (e.key === 'ArrowRight') plusSlides(1);
            else if (e.key === 'Escape') closeModal();
        }
    });

    // 여기서 말하는 인덱스는 박스순서임 그리드 순서
    initImageModalButtons('#projects', '.imageLoad', (index, btn) => {
        // 박스 순서(index)가 아니라 박스 클래스로 이미지 배열 반환 → 프로젝트 순서를 바꿔도 섞이지 않음
        const classes = btn.closest('.box').classList;
        const key = ['bankscope', 'Road', 'townsignal', 'tirecast', 'lunch', 'programmers'].find(c => classes.contains(c));
        switch (key) {
            case 'townsignal':
                return [
                    '/assets/images/townsignal/1.jpg',
                    '/assets/images/townsignal/2.jpg',
                    '/assets/images/townsignal/3.jpg',
                    '/assets/images/townsignal/4.jpg',
                    '/assets/images/townsignal/5.jpg',
                    '/assets/images/townsignal/6.jpg',
                    '/assets/images/townsignal/7.jpg',
                    '/assets/images/townsignal/8.jpg',
                    '/assets/images/townsignal/10.jpg',
                    '/assets/images/townsignal/11.jpg',
                    '/assets/images/townsignal/12.jpg',
                    '/assets/images/townsignal/13.jpg',
                    '/assets/images/townsignal/14.jpg',
                    '/assets/images/townsignal/15.jpg',
                    '/assets/images/townsignal/16.jpg',
                    '/assets/images/townsignal/17.jpg',
                    '/assets/images/townsignal/18.jpg',
                    '/assets/images/townsignal/19.jpg',
                    '/assets/images/townsignal/20.jpg',
                    '/assets/images/townsignal/21.jpeg',
                    '/assets/images/townsignal/22.jpeg',

                ];
            case 'bankscope':
                return [
                    '/assets/images/bankscope/1.jpg',
                    '/assets/images/bankscope/2.jpg',
                    '/assets/images/bankscope/3.jpg',
                    '/assets/images/bankscope/4.jpg',
                    '/assets/images/bankscope/5.jpg',
                    '/assets/images/bankscope/6.jpg',
                    '/assets/images/bankscope/7.jpg',
                    '/assets/images/bankscope/8.jpg',
                    '/assets/images/bankscope/9.jpg',
                    '/assets/images/bankscope/10.jpg',
                    '/assets/images/bankscope/11.jpg',
                    '/assets/images/bankscope/12.jpg',
                    '/assets/images/bankscope/13.jpg',
                    '/assets/images/bankscope/14.jpg',
                    '/assets/images/bankscope/15.jpg',
                    '/assets/images/bankscope/16.jpg',
                    '/assets/images/bankscope/17.jpg',
                    '/assets/images/bankscope/18.jpg',
                    '/assets/images/bankscope/19.jpg',
                    '/assets/images/bankscope/20.jpg',
                    '/assets/images/bankscope/21.jpg',
                    '/assets/images/bankscope/22.jpg',
                    '/assets/images/bankscope/23.jpg',
                    '/assets/images/bankscope/24.jpg'

                ]
            case 'Road':
                return [
                    '/assets/images/cors/slide01.jpg',
                    '/assets/images/cors/slide02.jpg',
                    '/assets/images/cors/slide03.jpg',
                    '/assets/images/cors/slide04.jpg',
                    '/assets/images/cors/slide05.jpg',
                    '/assets/images/cors/slide06.jpg',
                    '/assets/images/cors/slide07.jpg',
                    '/assets/images/cors/slide08.jpg',
                    '/assets/images/cors/slide09.jpg',
                    '/assets/images/cors/slide10.jpg',
                    '/assets/images/cors/slide11.jpg',
                    '/assets/images/cors/slide12.jpg',
                    '/assets/images/cors/slide13.jpg',
                    '/assets/images/cors/slide14.jpg',
                    '/assets/images/cors/slide15.jpg',
                    '/assets/images/cors/slide16.jpg',
                    '/assets/images/cors/slide17.jpg',
                    '/assets/images/cors/slide18.jpg',
                    '/assets/images/cors/slide19.jpg',
                    '/assets/images/cors/slide20.jpg',
                    '/assets/images/cors/slide21.jpg',
                    '/assets/images/cors/slide22.jpg',
                ];
            case 'tirecast':
                return [
                    '/assets/images/TireCast/1.jpg',
                    '/assets/images/TireCast/2.jpg',
                    '/assets/images/TireCast/3.jpg',
                    '/assets/images/TireCast/4.jpg',
                    '/assets/images/TireCast/5.jpg',
                    '/assets/images/TireCast/6.jpg',
                    '/assets/images/TireCast/7.jpg',
                    '/assets/images/TireCast/8.jpg',
                    '/assets/images/TireCast/9.jpg',
                    '/assets/images/TireCast/10.jpg',
                    '/assets/images/TireCast/11.jpg',
                    '/assets/images/TireCast/12.jpg',
                ]
            case 'lunch':
                return [
                    // HTML 파일 기준의 상대 경로를 사용해야 합니다.
                    '/assets/images/Lunch/1.jpg',
                    '/assets/images/Lunch/2.jpg',
                    '/assets/images/Lunch/3.jpg',
                    '/assets/images/Lunch/4.jpg',
                    '/assets/images/Lunch/5.jpg'
                ]
            case 'programmers':
                return [
                    '/assets/images/Programmers/programmers1.png',
                    '/assets/images/Programmers/programmers2.png'
                ]
            default:
                return false;

        }
    });

});