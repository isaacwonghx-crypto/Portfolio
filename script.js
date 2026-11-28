/** Here is for loading screen start */
window.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingProgress = document.getElementById('loadingProgress');
    const loadingPercent = document.getElementById('loadingPercent');

    let width = 0;
    let slowInterval = setInterval(() => {
        if (width >= 100) {
            clearInterval(slowInterval);
        } else {
            width += 1;
            loadingProgress.style.width = width + '%';
            loadingPercent.textContent = width + '%';
        }
    }, 35);

    window.addEventListener('load', function() {
        clearInterval(slowInterval);

        let finishInterval = setInterval(() => {
            if (width >= 100) {
                clearInterval(finishInterval);

                setTimeout(() => {
                    loadingScreen.classList.add('fade-out');
                    setTimeout(() => {
                        loadingScreen.style.display = 'none';
                    }, 500);
                }, 500);
            } else {
                width += 2;
                if (width > 100) width = 100;
                loadingProgress.style.width = width + '%';
                loadingPercent.textContent = width + '%';
            }
        }, 20);
    });
});
/** here is loading screen end */

/** here is for skillsCard start */
window.addEventListener('DOMContentLoaded', function() {
    const skillsArea = document.getElementById('skillsArea');
    if (!skillsArea) return;

    let isHovered = false;
    let isDragging = false;
    let startX;
    let scrollLeftStart;
    let scrollDirection = 1;
    const autoSpeed = 0.6;

    skillsArea.addEventListener('mouseenter', () => {
        isHovered = true;
    });
    skillsArea.addEventListener('mouseleave', () => {
        isHovered = false;
        isDragging = false;
        skillsArea.classList.remove('active-drag');
    });
    skillsArea.addEventListener('mousedown', (e) => {
        isDragging = true;
        skillsArea.classList.add('active-drag');
        startX = e.pageX - skillsArea.offsetLeft;
        scrollLeftStart = skillsArea.scrollLeft;
    });
    skillsArea.addEventListener('mouseup', () => {
        isDragging = false;
        skillsArea.classList.remove('active-drag');
    });
    skillsArea.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - skillsArea.offsetLeft;
        const walk = (x - startX) * 1.5;
        skillsArea.scrollLeft = scrollLeftStart - walk;
    });
    function autoDrift() {
        if (!isHovered && !isDragging) {
            const maxScroll = skillsArea.scrollWidth - skillsArea.clientWidth;
            if (maxScroll > 0) {
                skillsArea.scrollLeft += scrollDirection * autoSpeed;
                if (skillsArea.scrollLeft >= maxScroll - 1){
                    scrollDirection = -1;
                } else if (skillsArea.scrollLeft <= 1) {
                    scrollDirection = 1;
                }
            }
        }
        requestAnimationFrame(autoDrift);
    }
    requestAnimationFrame(autoDrift);
});
/** here is skillsCard end */

/** here is for journey part start */
window.addEventListener('DOMContentLoaded', function () {
    const container = document.getElementById('journeyContainer');
    const progress = document.getElementById('journeyProgress');
    const items = document.querySelectorAll('.timelineItem');
    if (!container || !progress || items.length === 0) return;

    function updateJourney() {
        const vh = window.innerHeight;
        let lastActive = items[0];

        items.forEach((item, i) => {
            const on = i === 0 || item.getBoundingClientRect().top < vh * 0.8;
            item.classList.toggle('active', on);
            if (on) lastActive = item;
        });

        const dotCenter = lastActive.offsetTop + 38;
        progress.style.height = Math.max(0, dotCenter - 20) + 'px';
    }

    let ticking = false;
    function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => { updateJourney(); ticking = false; });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('load', updateJourney);
    updateJourney();
});
/** here is fourney part end */