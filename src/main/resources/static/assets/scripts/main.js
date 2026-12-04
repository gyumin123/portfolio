// 메인 부제목 단어 애니메이션 (#subtitle이 있을 때만)
const $wordSplitEx = document.getElementById('subtitle');
if ($wordSplitEx) {
    const $words = $wordSplitEx.querySelector(':scope > .words');
    const {words} = anime.splitText($words, {
        words: {wrap: 'clip'}
    });
    anime.animate(words, {
        y: [
            {to: ['100%', '0%']},
            {to: '-100%', delay: 750, ease: 'in(3)'}
        ],
        duration: 1200,
        ease: 'out(3)',
        delay: anime.stagger(100),
        loop: true
    });
}


const $moreButton = document.getElementById('more');
const $aboutButton = document.getElementById('section-about');
const $skillsButton = document.getElementById('section-skills');
const $archiveButton = document.getElementById('section-archive');
const $projectsButton = document.getElementById('section-projects');
const $educationButton = document.getElementById('section-education');
$moreButton.addEventListener('click', (e) => {
    scrollToAbout()
})
$aboutButton.addEventListener('click', (e) => {
    scrollToAbout()
})
$skillsButton.addEventListener('click', (e) => {
    scrollToSkills()
})
$archiveButton.addEventListener('click', (e) => {
    scrollToArchiving()
})
$projectsButton.addEventListener('click', (e) => {
    scrollToProjects()
})
$educationButton.addEventListener('click', (e) => {
    scrollToEducation()
})
function scrollToAbout() {
    const resultsSection = document.getElementById('about');
    if (resultsSection) {

        resultsSection.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}
function scrollToSkills() {
    const resultsSection = document.getElementById('skills');
    if (resultsSection) {

        resultsSection.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}
function scrollToArchiving() {
    const resultsSection = document.getElementById('archive');
    if (resultsSection) {

        resultsSection.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}
function scrollToProjects() {
    const resultsSection = document.getElementById('projects');
    if (resultsSection) {

        resultsSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}



function scrollToEducation() {
    const resultsSection = document.getElementById('education');
    if (resultsSection) {
        resultsSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}
