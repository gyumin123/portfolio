const BOX_DELAY_FACTOR = 200;

const $contentToObserve = Array.from(document.body.querySelectorAll('#archive > .content'));
const $projectToObserve = Array.from(document.querySelectorAll('#projects > .content'));

const sectionIntersectionObserver = new IntersectionObserver((entries) => {
    for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        const $target = entry.target;
        const $boxes = $target.querySelectorAll('.box');

        if (entry.intersectionRatio <= 0) {
            for (let i = 0; i < $boxes.length; i++) {
                const $box = $boxes[i];
                $box.style.transitionDelay = `0ms`;
                $box.classList.remove('visible');
            }
        } else {
            for (let i = 0; i < $boxes.length; i++) {
                const $box = $boxes[i];
                $box.style.transitionDelay = `${i * BOX_DELAY_FACTOR}ms`;
                $box.classList.add('visible');
            }
        }
    }
}, {
    rootMargin: '-20% 0px -20% 0px'
});

// 2. 관찰 대상들을 등록합니다.
for (const $content of $contentToObserve) {
    sectionIntersectionObserver.observe($content);
}
for (const $content of $projectToObserve) {
    sectionIntersectionObserver.observe($content);
}