/* ================================================
   SCRIPT KITTENS — Free Cheats Vault JS v45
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
    initTiltEffect();
    initFantasyEffects();
});

/* ============ PRELOADER ============ */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    
    const letters = preloader.querySelectorAll('.loader-letter');
    const fill = preloader.querySelector('.loader-bar-fill');
    const subtext = preloader.querySelector('.loader-sub-label');
    
    // Animate letters
    letters.forEach((letter, i) => {
        setTimeout(() => {
            letter.style.opacity = '1';
            letter.style.transform = 'translateZ(0) scaleY(1)';
        }, i * 100);
    });
    
    // Animate fill bar
    setTimeout(() => {
        fill.style.width = '100%';
        subtext.textContent = 'INITIALIZING VAULT';
    }, 800);
    
    // Hide preloader
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 2000);
}

/* ============ CURSOR ============ */
function initCursor() {
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');
    if (!dot || !outline) return;
    
    let mouseX = -100, mouseY = -100;
    let outX = -100, outY = -100;
    const speed = 0.15;
    
    // Object pool for sparkles
    const sparklePool = [];
    const POOL_SIZE = 40;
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
        if (sparkleTimer % 2 !== 0) return;
        const sp = getSparkle();
        if (!sp) return;
        sp.active = true;
        const char = sparkleChars[Math.floor(Math.random() * sparkleChars.length)];
        const color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
        const size = 6 + Math.random() * 14;
        const ox = (Math.random() - 0.5) * 40;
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
        const particleCount = 12;
        for (let i = 0; i < particleCount; i++) {
            const sp = getSparkle();
            if (!sp) continue;
            sp.active = true;
            const angle = (Math.PI * 2 / particleCount) * i;
            const dist = 20 + Math.random() * 40;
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
    
    document.addEventListener('click', (e) => {
        clickBurst(e.clientX, e.clientY);
    });
    
    function updateCursor() {
        outX += (mouseX - outX) * speed;
        outY += (mouseY - outY) * speed;
        outline.style.left = outX + 'px';
        outline.style.top = outY + 'px';
        requestAnimationFrame(updateCursor);
    }
    
    updateCursor();
}

/* ============ PAGE TRANSITION ============ */
function initPageTransition() {
    // Page transition logic
}

/* ============ PARTICLES ============ */
function initParticles() {
    // Background particle effects
}

/* ============ COUNTERS ============ */
function initCounters() {
    // Animated counters for stats
}

/* ============ TABS ============ */
function initTabs() {
    const tabs = document.querySelectorAll('.cheats-tab');
    const panels = document.querySelectorAll('.cheats-panel');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetPanel = tab.dataset.panel;
            
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            
            tab.classList.add('active');
            document.querySelector(targetPanel).classList.add('active');
        });
    });
}

/* ============ FILTERS ============ */
function initFilters() {
    const filterBtns = document.querySelectorAll('.cheats-filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

/* ============ UPLOAD MODAL ============ */
function initUploadModal() {
    const uploadBtn = document.querySelector('.cheats-upload-btn');
    const modal = document.querySelector('.upload-modal');
    const closeBtn = document.querySelector('.upload-modal-close');
    
    if (!uploadBtn || !modal) return;
    
    uploadBtn.addEventListener('click', () => {
        modal.classList.add('active');
    });
    
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

/* ============ EXTERNAL CODES ============ */
function initExternalCodes() {
    // External codes functionality
}

/* ============ SEARCH ============ */
function initSearch() {
    const searchInput = document.querySelector('.cheats-hero-search input');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.cheat-card');
        
        cards.forEach(card => {
            const title = card.querySelector('.cheat-card-title').textContent.toLowerCase();
            const desc = card.querySelector('.cheat-card-desc').textContent.toLowerCase();
            
            if (title.includes(query) || desc.includes(query)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

/* ============ DOWNLOAD BUTTONS ============ */
function initDownloadButtons() {
    const downloadBtns = document.querySelectorAll('.cheat-dl-btn');
    
    downloadBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Download logic
            console.log('Download initiated');
        });
    });
}

/* ============ HEADER SCROLL ============ */
function initHeaderScroll() {
    const header = document.querySelector('.cheats-header');
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* ============ ENTRANCE ANIMATIONS ============ */
function initEntranceAnimations() {
    // Initial entrance animations
}

/* ============ SCROLL INDICATOR ============ */
function initScrollIndicator() {
    // Scroll progress indicator
}

/* ============ KEYBOARD SHORTCUTS ============ */
function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'k') {
            e.preventDefault();
            document.querySelector('.cheats-hero-search input').focus();
        }
    });
}

/* ============ LENIS SMOOTH SCROLL ============ */
function initLenisScroll() {
    if (typeof Lenis === 'undefined') return;
    
    const lenis = new Lenis({
        duration: 1.5,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: true,
        touchMultiplier: 1.2,
        wheelMultiplier: 0.7,
        lerp: 0.15,
        infinite: false,
        normalizeWheel: true,
        wheelSmoothTouch: true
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
    window._isNavScrolling = false;
    
    // Test if Lenis is working
    console.log('✅ Lenis smooth scroll initialized');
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
            
            tabs.forEach(t => t.classList.remove('active'));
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
console.log('%c🎮 Script Kittens — Free Cheats Vault v45', 'color: #8f00ff; font-size: 20px; font-weight: bold;');
console.log('%cUpload & download community codes and projects', 'color: #00f0ff; font-size: 13px;');
