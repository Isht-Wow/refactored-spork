// Collapsible Sidebar logic
function toggleSub(btn) {
    btn.classList.toggle('open');
    const subList = btn.parentElement.nextElementSibling;
    if (subList && subList.classList.contains('sub-nav-list')) {
        subList.classList.toggle('open');
    }
}

// Highlight active section in sidebar on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('h2, h3, h4, strong[id^="section"]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - (window.innerHeight * 0.4)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href.includes(current) && current !== '') {
            link.classList.add('active');

            // Also auto-expand parent lists if not already expanded
            let parent = link.parentElement.parentElement;
            while (parent && parent.classList.contains('sub-nav-list')) {
                parent.classList.add('open');
                let prevBtn = parent.previousElementSibling.querySelector('.collapse-btn');
                if (prevBtn) prevBtn.classList.add('open');
                parent = parent.parentElement.parentElement;
            }
        }
    });
});

// Function to inject content from JS chunks
function injectContent(htmlString) {
    const contentDiv = document.getElementById('content');
    if (contentDiv) {
        contentDiv.innerHTML += htmlString;
        // Re-run highlighting if hljs is available
        if (window.hljs) {
            window.hljs.highlightAll();
        }
    }
}

// Sidebar Resize Logic
(function () {
    const handle = document.getElementById('sidebarResizeHandle');
    if (!handle) return;

    let isDragging = false;

    handle.addEventListener('mousedown', (e) => {
        isDragging = true;
        handle.classList.add('dragging');
        document.body.style.cursor = 'col-resize';
        document.body.style.userSelect = 'none';
        e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const newWidth = Math.min(600, Math.max(200, e.clientX));
        document.documentElement.style.setProperty('--sidebar-width', newWidth + 'px');
    });

    document.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        handle.classList.remove('dragging');
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
    });
})();
