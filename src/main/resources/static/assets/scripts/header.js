document.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 0) {
    header.classList.add('scroll-active');
} else {
    header.classList.remove('scroll-active');
}

});

const $header = document.getElementById('header');
const $mobileHeader = document.getElementById('mobile-header');

const $homeButton = $header.querySelector(':scope >.home');
const $mobileHomeButton = $mobileHeader.querySelector(':scope >.mobile-header-content >.mobile-home');
function scrollToTop() {
    window.scrollTo({
        top: 0, // 뷰포트의 맨 위
        behavior: 'smooth'
    });
}
/**
 * 모바일 드롭다운 메뉴를 닫고 버튼 상태를 초기화합니다.
 */
function closeMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav-menu');
    if (!mobileNav) {
        console.error("mobileNav 요소(ID: 'mobile-nav-menu')를 찾을 수 없습니다.");
        return;
    }
    mobileNav.classList.remove('active');
    if (menuToggle) {
        menuToggle.classList.remove('active');
        if (menuToggle.hasAttribute('aria-expanded')) {
            menuToggle.setAttribute('aria-expanded', 'false');
            mobileNav.setAttribute('aria-hidden', 'true');
        }
    }
}
$homeButton.addEventListener('click', scrollToTop);
$mobileHomeButton.addEventListener('click', function() {
    scrollToTop();
    closeMobileMenu();
});

const $about = $header.querySelector(':scope > .nav >.menu.about');
const $skills = $header.querySelector(':scope > .nav >.menu.skills');
const $archive = $header.querySelector(':scope > .nav >.menu.archive');
const $projects = $header.querySelector(':scope > .nav >.menu.project');
const $education = $header.querySelector(':scope > .nav >.menu.education');
const $mobileNav = document.getElementById('mobile-nav-menu');
const $MobAbout = $mobileNav.querySelector(':scope .about');
const $MobSkills = $mobileNav.querySelector(':scope .skills');
const $MobArchive = $mobileNav.querySelector(':scope .archive');
const $MobProjects = $mobileNav.querySelector(':scope .projects');
const $MobEducation = $mobileNav.querySelector(':scope .education');

$about.addEventListener('click', function() {
    scrollToAbout()
})

$skills.addEventListener('click', function() {
    scrollToSkills()
})
$about.addEventListener('click', function() {
    scrollToAbout()
})
$archive.addEventListener('click', function() {
    scrollToArchiving()
})
$projects.addEventListener('click', function() {
    scrollToProjects()
})
$MobAbout.addEventListener('click', function() {
    scrollToAbout()
    closeMobileMenu();


})
$MobSkills.addEventListener('click', function() {
    scrollToSkills()
    closeMobileMenu();

})
$MobArchive.addEventListener('click', function() {
    scrollToArchiving()
    closeMobileMenu();

})
$MobProjects.addEventListener('click', function() {
    scrollToProjects()
    closeMobileMenu();

})
$education.addEventListener('click', function() {
    scrollToEducation()
})
$MobEducation.addEventListener('click', function() {
    scrollToEducation()
    closeMobileMenu();
})

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav-menu');

    menuToggle.addEventListener('click', () => {

        mobileNav.classList.toggle('active');

        menuToggle.classList.toggle('active');

        // 3. 접근성(A11y) 속성 업데이트 (기존 기능)
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        mobileNav.setAttribute('aria-hidden', isExpanded);
    });
});