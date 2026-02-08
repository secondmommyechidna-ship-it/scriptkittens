/* ================================================
   SCRIPT KITTENS — Free Cheats Vault JS  v42
   Cursor · Glitter · Preloader · Luxury feel
================================================ */

document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initLenisScroll();
    initCursor();
    initPageTransition();
    initParticles();
    init3DScene();
    initCounters();
    initTabs();
    initFilters();
    initUploadModal();
    initExternalCodes();
    initSearch();
    initDownloadButtons();
    initHeaderScroll();
    initEntranceAnimations();
    initScrollTrigger();
    initScrollIndicator();
    initKeyboardShortcuts();
    initAmbientGlitter();
    initCommandCenter();
    initTiltEffect();
    initFantasyEffects();
});

/* ============ PRELOADER ============ */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    // Skip preloader if arriving via page transition (from main page button)
    if (sessionStorage.getItem('skipPreloader') === '1') {
        sessionStorage.removeItem('skipPreloader');
        preloader.classList.add('hidden');
        return;
    }

    document.body.classList.add('loading');
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.classList.remove('loading');
    }, 2800);
}

/* ============ SPARKLE CURSOR (same as main page) ============ */
function initCursor() {
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');
    if (!dot || !outline) return;

    let mouseX = -100, mouseY = -100;
    let outX = -100, outY = -100;
    const speed = 0.15;

    // Object pool for sparkles
    const sparklePool = [];
    const POOL_SIZE = 40; // Increased pool size
    const sparkleChars = ['✦', '✧', '⋆', '✵', '⊹', '❖', '✨', '💫', '⭐', '🌟'];
    const sparkleColors = ['#00f0ff', '#c084fc', '#ff00a8', '#a855f7', '#34d399', '#fff', '#facc15', '#fb923c'];

    for (let i = 0; i < POOL_SIZE; i++) {
        const s = document.createElement('div');
        s.className = 'sparkle';
        s.style.cssText = 'position:fixed;pointer-events:none;z-index:99999;opacity:0;font-size:12px;';
        document.body.appendChild(s);
        sparklePool.push({ el: s, active: false });
    }

    function getSparkle() {
        for (const s of sparklePool) {
            if (!s.active) return s;
        }
        return null;
    }

    let sparkleTimer = 0;
    function emitGlitter(x, y) {
        sparkleTimer++;
        if (sparkleTimer % 2 !== 0) return; // More frequent sparkles
        const sp = getSparkle();
        if (!sp) return;
        sp.active = true;
        const char = sparkleChars[Math.floor(Math.random() * sparkleChars.length)];
        const color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
        const size = 6 + Math.random() * 14; // More varied sizes
        const ox = (Math.random() - 0.5) * 40; // Larger spread
        const oy = (Math.random() - 0.5) * 40;
        sp.el.textContent = char;
        sp.el.style.left = (x + ox) + 'px';
        sp.el.style.top = (y + oy) + 'px';
        sp.el.style.fontSize = size + 'px';
        sp.el.style.color = color;
        sp.el.style.textShadow = `0 0 ${8 + Math.random() * 8}px ${color}, 0 0 ${16 + Math.random() * 16}px ${color}`;
        sp.el.style.opacity = '1';
        sp.el.style.transform = 'scale(1) rotate(0deg)';
        sp.el.style.transition = 'none';
        requestAnimationFrame(() => {
            sp.el.style.transition = `all ${0.5 + Math.random() * 0.5}s ease-out`;
            sp.el.style.opacity = '0';
            sp.el.style.transform = `scale(0) rotate(${Math.random() * 360}deg) translateY(-${20 + Math.random() * 30}px)`;
        });
        setTimeout(() => { sp.active = false; }, 1000);
    }

    // Enhanced click burst with more particles
    function clickBurst(x, y) {
        const particleCount = 12; // More particles
        for (let i = 0; i < particleCount; i++) {
            const sp = getSparkle();
            if (!sp) continue;
            sp.active = true;
            const angle = (Math.PI * 2 / particleCount) * i;
            const dist = 20 + Math.random() * 40; // Larger burst radius
            const char = sparkleChars[Math.floor(Math.random() * sparkleChars.length)];
            const color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
            sp.el.textContent = char;
            sp.el.style.left = x + 'px';
            sp.el.style.top = y + 'px';
            sp.el.style.fontSize = (10 + Math.random() * 12) + 'px';
            sp.el.style.color = color;
            sp.el.style.textShadow = `0 0 ${10 + Math.random() * 10}px ${color}, 0 0 ${20 + Math.random() * 20}px ${color}`;
            sp.el.style.opacity = '1';
            sp.el.style.transform = 'scale(1)';
            sp.el.style.transition = 'none';
            requestAnimationFrame(() => {
                sp.el.style.transition = `all ${0.6 + Math.random() * 0.4}s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
                sp.el.style.left = (x + Math.cos(angle) * dist) + 'px';
                sp.el.style.top = (y + Math.sin(angle) * dist) + 'px';
                sp.el.style.opacity = '0';
                sp.el.style.transform = `scale(0) rotate(${Math.random() * 360}deg)`;
            });
            setTimeout(() => { sp.active = false; }, 800 + Math.random() * 400);
        }
    }

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
        emitGlitter(mouseX, mouseY);
    });

    document.addEventListener('mousedown', (e) => {
        dot.classList.add('active');
        outline.classList.add('active');
        clickBurst(e.clientX, e.clientY);
    });
    document.addEventListener('mouseup', () => {
        dot.classList.remove('active');
        outline.classList.remove('active');
    });

    // Hover state on interactive elements
    const hoverSelector = 'a, button, [role="button"], input, textarea, select, .cheat-card, .cheats-tab, .cheats-filter-btn';
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(hoverSelector)) {
            dot.classList.add('hover');
            outline.classList.add('hover');
        }
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest(hoverSelector)) {
            dot.classList.remove('hover');
            outline.classList.remove('hover');
        }
    });

    // Smooth outline follow
    function animateOutline() {
        outX += (mouseX - outX) * speed;
        outY += (mouseY - outY) * speed;
        outline.style.left = outX + 'px';
        outline.style.top = outY + 'px';
        requestAnimationFrame(animateOutline);
    }
    animateOutline();
}

/* ============ PAGE TRANSITION ============ */
function initPageTransition() {
    const overlay = document.getElementById('pageTransition');
    if (!overlay) return;

    const barFill = overlay.querySelector('.pt-bar-fill');

    // Back button — smooth transition then navigate
    const backBtn = document.getElementById('backToMain');
    if (backBtn) {
        backBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const href = backBtn.getAttribute('href');
            // Tell main page to skip its preloader
            sessionStorage.setItem('skipPreloader', '1');
            sessionStorage.setItem('pageTransition', '1');
            // Smooth fade-in
            overlay.classList.add('active');
            if (barFill) {
                barFill.style.transition = 'none';
                barFill.style.width = '0%';
                requestAnimationFrame(() => {
                    barFill.style.transition = 'width 1.4s cubic-bezier(0.22, 1, 0.36, 1)';
                    barFill.style.width = '100%';
                });
            }
            // Navigate after smooth transition
            setTimeout(() => {
                window.location.href = href;
            }, 1500);
        });
    }
}

/* ============ PARTICLE CANVAS ============ */
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W, H;
    const particles = [];
    const COUNT = 60;

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < COUNT; i++) {
        particles.push({
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * 1.8 + 0.4,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            alpha: Math.random() * 0.35 + 0.05,
            hue: Math.random() > 0.5 ? 270 : 185
        });
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        for (const p of particles) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = W;
            if (p.x > W) p.x = 0;
            if (p.y < 0) p.y = H;
            if (p.y > H) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, ${p.alpha})`;
            ctx.fill();
        }

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(143, 0, 255, ${0.04 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    }
    draw();
}

/* ============ STAT COUNTERS ============ */
function initCounters() {
    const statNums = document.querySelectorAll('.hero-stat-num[data-target]');
    if (!statNums.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target, 10);
                animateCounter(el, target);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.3 });

    statNums.forEach(el => observer.observe(el));
}

function animateCounter(el, target) {
    const duration = 1800;
    const start = performance.now();
    const easeOut = t => 1 - Math.pow(1 - t, 3);

    function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const val = Math.round(easeOut(progress) * target);
        el.textContent = val.toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

/* ============ TAB SWITCHING ============ */
function initTabs() {
    const tabs = document.querySelectorAll('.cheats-tab');
    const panels = document.querySelectorAll('.cheats-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            if (typeof gsap !== 'undefined') {
                gsap.fromTo(tab, { scale: 0.93 }, { scale: 1, duration: 0.35, ease: 'back.out(2)' });
            }
            panels.forEach(p => {
                if (p.id === `panel-${target}`) {
                    p.classList.add('active');
                    animateCardsIn(p);
                } else {
                    p.classList.remove('active');
                }
            });
            document.querySelectorAll('.cheats-filter-btn').forEach(f => f.classList.remove('active'));
            const allBtn = document.querySelector('.cheats-filter-btn[data-filter="all"]');
            if (allBtn) allBtn.classList.add('active');
        });
    });
}

function animateCardsIn(panel) {
    if (typeof gsap === 'undefined') return;
    const cards = panel.querySelectorAll('.cheat-card');
    gsap.fromTo(cards,
        { y: 40, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 0.55, stagger: 0.07, ease: 'power3.out', clearProps: 'transform' }
    );
}

/* ============ LANGUAGE FILTERS ============ */
function initFilters() {
    const filterBtns = document.querySelectorAll('.cheats-filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(f => f.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            const activePanel = document.querySelector('.cheats-panel.active');
            if (!activePanel) return;

            const cards = activePanel.querySelectorAll('.cheat-card');
            let delay = 0;
            cards.forEach(card => {
                const lang = card.dataset.lang;
                const show = filter === 'all' || lang === filter;
                if (typeof gsap !== 'undefined') {
                    if (show) {
                        card.style.display = '';
                        gsap.fromTo(card,
                            { opacity: 0, y: 20, scale: 0.95 },
                            { opacity: 1, y: 0, scale: 1, duration: 0.4, delay: delay * 0.06, ease: 'power2.out' }
                        );
                        delay++;
                    } else {
                        gsap.to(card, { opacity: 0, scale: 0.92, duration: 0.25, onComplete: () => { card.style.display = 'none'; } });
                    }
                } else {
                    card.style.display = show ? '' : 'none';
                }
            });
        });
    });
}

/* ============ UPLOAD MODAL ============ */
function initUploadModal() {
    const modal = document.getElementById('uploadModal');
    const openBtn = document.getElementById('uploadBtn');
    const closeBtn = document.getElementById('closeUploadModal');
    const overlay = modal?.querySelector('.upload-modal-overlay');
    const dropzone = document.getElementById('uploadDropzone');
    const fileInput = document.getElementById('uploadFile');
    const form = document.getElementById('uploadForm');
    if (!modal || !openBtn) return;

    openBtn.addEventListener('click', () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    closeBtn?.addEventListener('click', closeModal);
    overlay?.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });

    if (dropzone && fileInput) {
        dropzone.addEventListener('click', () => fileInput.click());
        dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
        dropzone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropzone.classList.remove('dragover');
            if (e.dataTransfer.files.length) {
                fileInput.files = e.dataTransfer.files;
                const name = e.dataTransfer.files[0].name;
                dropzone.querySelector('p').innerHTML = `<i class="fas fa-check-circle" style="color:#22c55e"></i> ${name}`;
                showToast('File selected: ' + name, 'success');
            }
        });
        fileInput.addEventListener('change', () => {
            if (fileInput.files.length) {
                dropzone.querySelector('p').innerHTML = `<i class="fas fa-check-circle" style="color:#22c55e"></i> ${fileInput.files[0].name}`;
            }
        });
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('uploadTitle')?.value;
            const category = document.getElementById('uploadCategory')?.value;
            if (!title) { showToast('Please enter a title', 'info'); return; }

            const submitBtn = form.querySelector('.upload-submit-btn .btn-content');
            if (submitBtn) submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Uploading...';

            setTimeout(() => {
                const grid = category === 'project'
                    ? document.getElementById('projectsGrid')
                    : document.getElementById('codesGrid');
                if (grid) {
                    const lang = document.getElementById('uploadLang')?.value || 'other';
                    const desc = document.getElementById('uploadDesc')?.value || 'No description provided.';
                    const html = createCardHTML(title, desc, lang, category === 'project');
                    grid.insertAdjacentHTML('afterbegin', html);
                    const card = grid.firstElementChild;
                    if (typeof gsap !== 'undefined') {
                        gsap.fromTo(card,
                            { y: -30, opacity: 0, scale: 0.88 },
                            { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.5)' }
                        );
                    }
                    updateTabCounts();
                }
                showToast(`"${title}" published to vault!`, 'success');
                if (submitBtn) submitBtn.innerHTML = '<i class="fas fa-rocket"></i> Publish to Vault';
                form.reset();
                if (dropzone) dropzone.querySelector('p').innerHTML = 'Drag & drop files here or <span>browse</span>';
                closeModal();
            }, 1500);
        });
    }
}

/* Create card HTML (no code preview — clean cards) */
function createCardHTML(title, desc, lang, isProject) {
    const langMap = {
        python:     { icon: '<i class="fab fa-python"></i> Python',      cls: 'python' },
        javascript: { icon: '<i class="fab fa-js-square"></i> JavaScript', cls: 'javascript' },
        lua:        { icon: '<i class="fas fa-moon"></i> Lua',           cls: 'lua' },
        cpp:        { icon: '<i class="fas fa-cogs"></i> C++',           cls: 'cpp' },
        csharp:     { icon: '<i class="fas fa-hashtag"></i> C#',         cls: 'csharp' },
        java:       { icon: '<i class="fab fa-java"></i> Java',          cls: 'javascript' },
        other:      { icon: '<i class="fas fa-file-code"></i> Other',    cls: 'python' }
    };
    const l = langMap[lang] || langMap.other;

    const projectSection = isProject ? `
        <div class="project-badge"><i class="fas fa-folder-open"></i> Full Project</div>
        <div class="project-stats-bar">
            <span><i class="fas fa-file-code"></i> — files</span>
            <span><i class="fas fa-database"></i> — MB</span>
            <span><i class="fas fa-code-branch"></i> — commits</span>
        </div>` : '';

    return `
        <div class="cheat-card ${isProject ? 'project-card' : ''}" data-lang="${lang}" data-title="${title}">
            <div class="cheat-card-shimmer"></div>
            <div class="cheat-card-glow"></div>
            <div class="cheat-card-top">
                <div class="cheat-card-lang ${l.cls}">${l.icon}</div>
                <div class="cheat-card-status">
                    <span class="status-dot online"></span> New
                </div>
            </div>
            ${projectSection}
            <h3 class="cheat-card-title">${title}</h3>
            <p class="cheat-card-desc">${desc}</p>
            <div class="cheat-card-tags">
                <span class="card-tag"><i class="fas fa-bolt"></i> New</span>
            </div>
            <div class="cheat-card-meta">
                <div class="meta-left">
                    <div class="meta-avatar">YU</div>
                    <span class="meta-author">You</span>
                </div>
                <div class="meta-right">
                    <span><i class="fas fa-download"></i> 0</span>
                    <span><i class="fas fa-star"></i> —</span>
                </div>
            </div>
            <div class="cheat-card-footer">
                <span class="card-version">v1.0</span>
                <span class="card-time"><i class="fas fa-clock"></i> Just now</span>
            </div>
            <div class="cheat-card-actions">
                <button class="cheat-dl-btn">
                    <span class="btn-bg"></span>
                    <span class="btn-content"><i class="fas fa-download"></i> ${isProject ? 'Download ZIP' : 'Download'}</span>
                </button>
                <button class="cheat-preview-btn"><i class="fas fa-eye"></i></button>
            </div>
        </div>`;
}

function updateTabCounts() {
    const codesCount = document.querySelectorAll('#panel-codes .cheat-card').length;
    const projectsCount = document.querySelectorAll('#panel-projects .cheat-card').length;
    const externalCount = document.querySelectorAll('#panel-external .external-card').length;
    document.querySelectorAll('.cheats-tab').forEach(tab => {
        const count = tab.querySelector('.cheats-tab-count');
        if (tab.dataset.tab === 'codes' && count) count.textContent = codesCount;
        if (tab.dataset.tab === 'projects' && count) count.textContent = projectsCount;
        if (tab.dataset.tab === 'external' && count) count.textContent = externalCount;
    });
}

/* ============ EXTERNAL CODES FORM ============ */
function initExternalCodes() {
    const form = document.getElementById('externalCodeForm');
    const grid = document.getElementById('externalGrid');
    if (!form || !grid) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('externalCodeName')?.value?.trim();
        const category = document.getElementById('externalCodeCategory')?.value || 'other';
        const scan = document.getElementById('externalScanValue')?.value || '';
        const replace = document.getElementById('externalReplaceValue')?.value || '';
        const notes = document.getElementById('externalCodeNotes')?.value || '';

        if (!name) {
            showToast('Please enter a code name', 'info');
            return;
        }

        const html = createExternalCardHTML({ name, category, scan, replace, notes });
        grid.insertAdjacentHTML('afterbegin', html);
        const card = grid.firstElementChild;
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(card,
                { y: -20, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' }
            );
        }

        updateTabCounts();
        form.reset();
        showToast(`"${name}" published to Codes`, 'success');
    });
}

function createExternalCardHTML({ name, category, scan, replace, notes }) {
    const categoryMap = {
        aim: 'Aim / Assist',
        camera: 'Camera / View',
        wall: 'Wall / Visual',
        movement: 'Movement',
        other: 'Other'
    };
    const tag = categoryMap[category] || 'Other';
    const safeScan = escapeHtml(scan || '—');
    const safeReplace = escapeHtml(replace || '—');
    const safeNotes = escapeHtml(notes || '—');

    return `
        <div class="external-card" data-title="${escapeHtml(name)}" data-lang="external">
            <div class="external-card-top">
                <div class="external-card-title">${escapeHtml(name)}</div>
                <div class="external-card-tag">${tag}</div>
            </div>
            <div class="external-card-body">
                <div class="external-block">
                    <span class="external-block-label">S</span>
                    <pre>${safeScan}</pre>
                </div>
                <div class="external-block">
                    <span class="external-block-label">R</span>
                    <pre>${safeReplace}</pre>
                </div>
                <div class="external-block">
                    <span class="external-block-label">Notes</span>
                    <pre>${safeNotes}</pre>
                </div>
            </div>
            <div class="external-card-footer">
                <span class="external-meta"><i class="fas fa-user"></i> Community Upload</span>
            </div>
        </div>`;
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

/* ============ SEARCH ============ */
function initSearch() {
    const input = document.getElementById('searchInput');
    if (!input) return;

    let debounce;
    input.addEventListener('input', () => {
        clearTimeout(debounce);
        debounce = setTimeout(() => {
            const q = input.value.toLowerCase().trim();
            const activePanel = document.querySelector('.cheats-panel.active');
            if (!activePanel) return;

            const cards = activePanel.querySelectorAll('.cheat-card');
            cards.forEach(card => {
                const title = (card.dataset.title || '').toLowerCase();
                const lang = (card.dataset.lang || '').toLowerCase();
                const desc = card.querySelector('.cheat-card-desc')?.textContent.toLowerCase() || '';
                const match = !q || title.includes(q) || lang.includes(q) || desc.includes(q);

                if (typeof gsap !== 'undefined') {
                    if (match) {
                        card.style.display = '';
                        gsap.to(card, { opacity: 1, scale: 1, duration: 0.3 });
                    } else {
                        gsap.to(card, { opacity: 0, scale: 0.93, duration: 0.2, onComplete: () => card.style.display = 'none' });
                    }
                } else {
                    card.style.display = match ? '' : 'none';
                }
            });
        }, 200);
    });
}

/* ============ DOWNLOAD BUTTONS ============ */
function initDownloadButtons() {
    document.addEventListener('click', (e) => {
        const dlBtn = e.target.closest('.cheat-dl-btn');
        if (dlBtn) {
            const card = dlBtn.closest('.cheat-card');
            const title = card?.querySelector('.cheat-card-title')?.textContent || 'file';
            const btnContent = dlBtn.querySelector('.btn-content');
            const originalHTML = btnContent ? btnContent.innerHTML : dlBtn.innerHTML;

            if (btnContent) btnContent.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Downloading...';
            dlBtn.style.pointerEvents = 'none';

            setTimeout(() => {
                if (btnContent) btnContent.innerHTML = '<i class="fas fa-check"></i> Done!';
                const bg = dlBtn.querySelector('.btn-bg');
                if (bg) bg.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
                showToast(`Downloaded "${title}" successfully!`, 'success');

                const dlCount = card?.querySelector('.meta-right span:first-child');
                if (dlCount) {
                    const num = parseInt(dlCount.textContent.replace(/\D/g, '')) || 0;
                    dlCount.innerHTML = `<i class="fas fa-download"></i> ${num + 1}`;
                }

                setTimeout(() => {
                    if (btnContent) btnContent.innerHTML = originalHTML;
                    if (bg) bg.style.background = '';
                    dlBtn.style.pointerEvents = '';
                }, 2000);
            }, 1200);
        }

        const previewBtn = e.target.closest('.cheat-preview-btn');
        if (previewBtn) {
            const title = previewBtn.closest('.cheat-card')?.querySelector('.cheat-card-title')?.textContent || 'item';
            showToast(`Preview for "${title}" — coming soon!`, 'info');
        }
    });
}

/* ============ HEADER SCROLL EFFECT ============ */
function initHeaderScroll() {
    const header = document.getElementById('cheatsHeader');
    if (!header) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                header.classList.toggle('scrolled', window.scrollY > 40);
                ticking = false;
            });
            ticking = true;
        }
    });
}

/* ============ KEYBOARD SHORTCUTS ============ */
function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const input = document.getElementById('searchInput');
            if (input) {
                input.focus();
                input.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
}

/* ============ TOAST NOTIFICATION ============ */
function showToast(message, type = 'info') {
    document.querySelectorAll('.cheats-toast').forEach(t => t.remove());
    const icons = {
        success: '<i class="fas fa-check-circle"></i>',
        info: '<i class="fas fa-info-circle"></i>'
    };
    const toast = document.createElement('div');
    toast.className = 'cheats-toast';
    toast.innerHTML = `
        <div class="cheats-toast-icon ${type}">${icons[type] || icons.info}</div>
        <span>${message}</span>`;
    document.body.appendChild(toast);
    requestAnimationFrame(() => {
        setTimeout(() => toast.classList.add('show'), 10);
    });
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 450);
    }, 3500);
}

/* ============ ENTRANCE ANIMATIONS (hero clip-path like index) ============ */
function initEntranceAnimations() {
    if (typeof gsap === 'undefined') return;

    const skipped = document.getElementById('preloader')?.classList.contains('hidden');
    const baseDelay = skipped ? 0.3 : 2.9;

    // Hero timeline: clip-path reveal for title lines (like index.html)
    const heroTl = gsap.timeline({ delay: baseDelay });
    heroTl.fromTo('.cheats-hero-badge', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' });
    heroTl.fromTo('.cheats-hero-title .title-line',
        { clipPath: 'inset(100% 0 0 0)', y: 50 },
        { clipPath: 'inset(0% 0 0 0)', y: 0, duration: 1, ease: 'power4.out', stagger: 0.12 }
    );
    heroTl.fromTo('.cheats-hero-tagline',
        { clipPath: 'inset(100% 0 0 0)', y: 24, opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
    );
    heroTl.fromTo('.cheats-hero-desc', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.4');
    heroTl.fromTo('.hero-stat', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power3.out' }, '-=0.25');
    heroTl.fromTo('.cheats-hero-search', { y: 20, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, '-=0.2');

    gsap.fromTo('.cheats-header',
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: baseDelay }
    );

    gsap.fromTo('.cheats-toolbar',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: baseDelay + 0.6 }
    );

    setTimeout(() => {
        const activePanel = document.querySelector('.cheats-panel.active');
        if (activePanel) animateCardsIn(activePanel);
    }, (baseDelay + 0.8) * 1000);
}

/* ============ SCROLL TRIGGER ANIMATIONS ============ */
function initScrollTrigger() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Hero section animations
    gsap.from('.cheats-hero-title .word', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out',
        scrollTrigger: {
            trigger: '.cheats-hero',
            start: 'top 80%'
        }
    });

    gsap.from('.cheats-hero-tagline', {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: 'elastic.out(1, 0.5)',
        scrollTrigger: {
            trigger: '.cheats-hero',
            start: 'top 80%'
        }
    });

    gsap.from('.cheats-hero-desc', {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.cheats-hero',
            start: 'top 80%'
        }
    });

    // Stats counter animation
    gsap.from('.cheats-hero-stats .hero-stat', {
        scale: 0.5,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'back.out(1.7)',
        scrollTrigger: {
            trigger: '.cheats-hero-stats',
            start: 'top 85%'
        }
    });

    // Search bar animation
    gsap.from('.cheats-hero-search', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.cheats-hero',
            start: 'top 80%'
        }
    });

    // Command Center entrance
    gsap.from('.command-center', {
        scale: 0.8,
        opacity: 0,
        duration: 1.5,
        ease: 'elastic.out(1, 0.8)',
        scrollTrigger: {
            trigger: '.command-center',
            start: 'top 85%'
        }
    });

    // Toolbar animations
    gsap.from('.cheats-toolbar', {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.cheats-toolbar',
            start: 'top 85%'
        }
    });

    // Card grid animations with stagger
    gsap.from('.cheat-card', {
        scale: 0.8,
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.cheats-grid',
            start: 'top 80%'
        }
    });

    // External cards animation
    gsap.from('.external-card', {
        x: -100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.external-grid',
            start: 'top 80%'
        }
    });

    // Upload modal entrance
    gsap.from('.upload-modal-content', {
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.upload-modal',
            start: 'top 85%'
        }
    });

    // Parallax effect for background elements
    gsap.to('.cheats-bg-glow-1', {
        yPercent: -50,
        ease: 'none',
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });

    gsap.to('.cheats-bg-glow-2', {
        yPercent: -30,
        ease: 'none',
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });

    gsap.to('.cheats-bg-glow-3', {
        yPercent: -70,
        ease: 'none',
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });

    // Floating anime GIFs parallax
    gsap.to('.anime-gif.gif-1', {
        yPercent: -80,
        rotation: 360,
        ease: 'none',
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom top',
            scrub: 2
        }
    });

    gsap.to('.anime-gif.gif-4', {
        yPercent: -60,
        rotation: -360,
        ease: 'none',
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom top',
            scrub: 2
        }
    });

    // Section zoom transitions
    gsap.utils.toArray('.cheats-main > *').forEach(section => {
        gsap.to(section, {
            scale: 0.95,
            opacity: 0.8,
            ease: 'none',
            scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
    });

    // Button hover effects
    document.querySelectorAll('.cheat-dl-btn, .cheat-preview-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, {
                scale: 1.1,
                duration: 0.2,
                ease: 'power2.out'
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                scale: 1,
                duration: 0.2,
                ease: 'power2.out'
            });
        });
    });

    // Tab button animations
    document.querySelectorAll('.cheats-tab').forEach((tab, index) => {
        gsap.from(tab, {
            scale: 0.8,
            opacity: 0,
            duration: 0.5,
            delay: index * 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
                trigger: '.cheats-tabs',
                start: 'top 85%'
            }
        });
    });

    // Filter button animations
    document.querySelectorAll('.cheats-filter-btn').forEach((btn, index) => {
        gsap.from(btn, {
            x: -50,
            opacity: 0,
            duration: 0.5,
            delay: index * 0.05,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.cheats-filters',
                start: 'top 85%'
            }
        });
    });
}

/* ============ LENIS SMOOTH SCROLL ============ */
function initLenisScroll() {
    if (typeof Lenis === 'undefined') return;
    
    const lenis = new Lenis({
        duration: 1.8,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false,
        touchMultiplier: 2,
        wheelMultiplier: 0.9,
        lerp: 0.08,
        infinite: false
    });
    
    // Integrate with GSAP ScrollTrigger
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        lenis.on('scroll', ScrollTrigger.update);
        
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
        
        gsap.ticker.lagSmoothing(0);
    } else {
        // Only use manual RAF loop if GSAP is not available
        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }
    
    // Make lenis accessible globally for anchor links
    window.lenis = lenis;
    window._isNavScrolling = false; // Flag to pause scrollspy during nav clicks
}

/* ============ 3D SCENE ============ */
function init3DScene() {
    if (typeof THREE === 'undefined') return;
    
    const container = document.getElementById('three-container');
    if (!container) return;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    
    // Create floating particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 500;
    const posArray = new Float32Array(particlesCount * 3);
    
    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.02,
        color: 0x8f00ff,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });
    
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    
    camera.position.z = 3;
    
    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        particlesMesh.rotation.y += 0.001;
        particlesMesh.rotation.x += 0.0005;
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

/* ============ COMMAND CENTER ============ */
function initCommandCenter() {
    const commandCenter = document.getElementById('commandCenter');
    if (!commandCenter) return;
    
    // Terminal typing effect
    const typingLine = document.getElementById('typingLine');
    const commands = [
        'scan --new',
        'download --all',
        'filter --lang=python',
        'status --detailed',
        'help --advanced'
    ];
    
    let cmdIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeCommand() {
        if (!typingLine) return;
        
        const currentCmd = commands[cmdIndex];
        const cursor = typingLine.querySelector('.cc-cursor');
        
        if (!isDeleting && charIndex < currentCmd.length) {
            // Typing
            const cmdSpan = document.createElement('span');
            cmdSpan.className = 'cc-cmd';
            cmdSpan.textContent = currentCmd[charIndex];
            typingLine.insertBefore(cmdSpan, cursor);
            charIndex++;
            setTimeout(typeCommand, 100);
        } else if (isDeleting && charIndex > 0) {
            // Deleting
            const cmdSpans = typingLine.querySelectorAll('.cc-cmd');
            if (cmdSpans.length > 0) {
                cmdSpans[cmdSpans.length - 1].remove();
                charIndex--;
                setTimeout(typeCommand, 50);
            }
        } else if (!isDeleting && charIndex === currentCmd.length) {
            // Finished typing, pause then delete
            isDeleting = true;
            setTimeout(typeCommand, 2000);
        } else if (isDeleting && charIndex === 0) {
            // Finished deleting, move to next command
            isDeleting = false;
            cmdIndex = (cmdIndex + 1) % commands.length;
            setTimeout(typeCommand, 500);
        }
    }
    
    setTimeout(typeCommand, 2000);
    
    // Tab switching
    const tabs = commandCenter.querySelectorAll('.cc-tab');
    const panels = commandCenter.querySelectorAll('.cc-tab-panel');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetPanel = tab.dataset.tab;
            
            tabs.forEach(tab => tab.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            
            tab.classList.add('active');
            commandCenter.querySelector(`[data-panel="${targetPanel}"]`).classList.add('active');
        });
    });
    
    // Action buttons
    const actionBtns = commandCenter.querySelectorAll('.cc-action-btn');
    const terminalBody = document.getElementById('terminalBody');
    
    actionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cmd = btn.dataset.cmd;
            if (terminalBody) {
                const newLine = document.createElement('div');
                newLine.className = 'cc-line';
                newLine.innerHTML = `<span class="cc-prompt">❯</span> <span class="cc-cmd">${cmd}</span>`;
                terminalBody.insertBefore(newLine, typingLine);
                
                // Simulate response
                setTimeout(() => {
                    const response = document.createElement('div');
                    response.className = 'cc-line cc-line--success';
                    response.innerHTML = `<i class="fas fa-check-circle"></i> Command executed successfully`;
                    terminalBody.insertBefore(response, typingLine);
                    
                    // Smooth scroll to bottom with animation
                    terminalBody.scrollTo({
                        top: terminalBody.scrollHeight,
                        behavior: 'smooth'
                    });
                }, 500);
            }
        });
    });
    
    // Update uptime
    let seconds = 0;
    setInterval(() => {
        seconds++;
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        const uptime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        const uptimeEl = document.getElementById('ccUptime');
        if (uptimeEl) uptimeEl.textContent = uptime;
    }, 1000);
}

/* ============ TILT EFFECT ============ */
function initTiltEffect() {
    const cards = document.querySelectorAll('.cheat-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}

/* ============ FANTASY EFFECTS ============ */
function initFantasyEffects() {
    // Animate floating orbs
    const orbs = document.querySelectorAll('.orb, .cheats-orb');
    
    orbs.forEach((orb, index) => {
        gsap.to(orb, {
            y: 'random(-30, 30)',
            x: 'random(-20, 20)',
            rotation: 'random(-180, 180)',
            duration: 'random(3, 6)',
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: index * 0.2
        });
    });
    
    // Animate anime GIFs
    const animeGifs = document.querySelectorAll('.anime-gif');
    
    animeGifs.forEach((gif, index) => {
        gsap.to(gif, {
            y: 'random(-40, 40)',
            rotation: 'random(-15, 15)',
            duration: 'random(4, 8)',
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: index * 0.5
        });
    });
}

/* ============ ENHANCED AMBIENT GLITTER ============ */
function initAmbientGlitter() {
    setInterval(() => {
        if (Math.random() > 0.7) {
            const glitter = document.createElement('div');
            glitter.style.cssText = `
                position: fixed;
                pointer-events: none;
                z-index: 1;
                left: ${Math.random() * window.innerWidth}px;
                top: ${window.innerHeight + 20}px;
                width: 4px;
                height: 4px;
                background: ${['#00f0ff', '#c084fc', '#ff00a8', '#34d399'][Math.floor(Math.random() * 4)]};
                border-radius: 50%;
                box-shadow: 0 0 10px currentColor;
                animation: floatUp 3s ease-out forwards;
            `;
            document.body.appendChild(glitter);
            setTimeout(() => glitter.remove(), 3000);
        }
    }, 300);

    // Add floating up animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% { 
                opacity: 0;
                transform: translateY(0) scale(0);
            }
            10% {
                opacity: 1;
                transform: translateY(-20px) scale(1);
            }
            90% {
                opacity: 1;
                transform: translateY(-200px) scale(1);
            }
            100% { 
                opacity: 0;
                transform: translateY(-250px) scale(0.5);
            }
        }
    `;
    document.head.appendChild(style);
}

/* ============ CONSOLE BRANDING ============ */
console.log('%c🎮 Script Kittens — Free Cheats Vault v42', 'color: #8f00ff; font-size: 20px; font-weight: bold;');
console.log('%cUpload & download community codes and projects', 'color: #00f0ff; font-size: 13px;');
