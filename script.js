/* ================================================
   SCRIPT KITTENS - Ultimate Premium Website v3.0
   Created by Furqan | 2026 Elite Design
================================================ */

// Force scroll to top immediately on page load
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

document.addEventListener('DOMContentLoaded', () => {
    // Scroll to top on page load/refresh
    window.scrollTo(0, 0);
    
    // Initialize all modules
    initPreloader();
    initLenisScroll();
    initCursor();
    initParticles();
    init3DScene();
    initSidePanel();
    initUserProfile();
    initCounters();
    initScrollAnimations();
    initTiltEffect();
    initFantasyEffects();
    initLogoCarousel();
    initProductShowcase();
    initTopControls(); // Initialize top control buttons
    preventZoom(); // Prevent user zoom/scaling
});

/* ============ PREVENT USER ZOOM/SCALING ============ */
function preventZoom() {
    // Prevent pinch zoom on touch devices
    document.addEventListener('touchstart', function(e) {
        if (e.touches.length > 1) {
            e.preventDefault();
        }
    }, { passive: false });

    // Prevent double-tap zoom
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(e) {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, { passive: false });

    // Prevent keyboard zoom (Ctrl/Cmd + Plus/Minus/0)
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && 
            (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) {
            e.preventDefault();
        }
    }, { passive: false });

    // Prevent mouse wheel zoom (Ctrl/Cmd + Wheel)
    document.addEventListener('wheel', function(e) {
        if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
        }
    }, { passive: false });

    // Prevent gesture zoom on trackpad
    document.addEventListener('gesturestart', function(e) {
        e.preventDefault();
    }, { passive: false });

    document.addEventListener('gesturechange', function(e) {
        e.preventDefault();
    }, { passive: false });

    document.addEventListener('gestureend', function(e) {
        e.preventDefault();
    }, { passive: false });
}

/* ============ LOGO GIF CAROUSEL ============ */
function initLogoCarousel() {
    const gifs = document.querySelectorAll('.logo-gif');
    if (gifs.length === 0) return;
    
    let currentIndex = 0;
    
    setInterval(() => {
        // Remove active from current
        gifs[currentIndex].classList.remove('active');
        
        // Move to next
        currentIndex = (currentIndex + 1) % gifs.length;
        
        // Add active to new
        gifs[currentIndex].classList.add('active');
    }, 5000); // Change every 5 seconds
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
        infinite: false,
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
    
    // Handle anchor links with smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                window._isNavScrolling = true;
                lenis.scrollTo(target, {
                    offset: 0,
                    duration: 1.2,
                    easing: (t) => 1 - Math.pow(1 - t, 3),
                    onComplete: () => {
                        window._isNavScrolling = false;
                    }
                });
            }
        });
    });
}

/* ============ PRELOADER - LETTER ANIMATION ============ */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    // Skip preloader entirely if arriving via page transition (back from cheats)
    if (sessionStorage.getItem('skipPreloader') === '1') {
        sessionStorage.removeItem('skipPreloader');
        preloader.classList.add('hidden');
        document.body.style.overflow = 'visible';
        return;
    }

    // Animate percentage counter - start after a small delay
    const percentageValue = document.querySelector('.percentage-value');
    if (percentageValue) {
        let currentPercent = 0;
        const duration = 2300; // 2.3 seconds
        const fps = 60;
        const increment = 100 / (duration / (1000 / fps));
        
        // Start counting after 300ms delay
        setTimeout(() => {
            const percentInterval = setInterval(() => {
                currentPercent += increment;
                if (currentPercent >= 100) {
                    currentPercent = 100;
                    clearInterval(percentInterval);
                }
                percentageValue.textContent = Math.floor(currentPercent);
            }, 1000 / fps);
        }, 300);
    }

    window.addEventListener('load', () => {
        setTimeout(() => {
            if (preloader) {
                preloader.classList.add('hidden');
                document.body.style.overflow = 'visible';
            }
        }, 2800);
    });

    // Fallback
    setTimeout(() => {
        if (preloader && !preloader.classList.contains('hidden')) {
            preloader.classList.add('hidden');
            document.body.style.overflow = 'visible';
        }
    }, 4500);
}

/* ============ OPTIMIZED SPARKLE CURSOR ============ */
function initCursor() {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    if (!cursorDot || !cursorOutline) return;
    
    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let outlineX = 0, outlineY = 0;
    let lastSparkleTime = 0;
    
    const dotSpeed = 0.5;
    const outlineSpeed = 0.15;
    
    // Glitter config - more symbols and colors
    const glitterColors = ['#00f0ff', '#8f00ff', '#ff00a8', '#c084fc', '#f0abfc', '#a855f7', '#e879f9', '#d946ef'];
    const glitterSymbols = ['✦', '✧', '★', '✴', '❋', '✺', '✶', '⋆', '✸'];
    
    // === OBJECT POOL for glitter (reuse elements instead of create/destroy) ===
    const POOL_SIZE = 30;
    const pool = [];
    const poolContainer = document.createElement('div');
    poolContainer.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;pointer-events:none;z-index:99997;';
    document.body.appendChild(poolContainer);
    
    for (let i = 0; i < POOL_SIZE; i++) {
        const el = document.createElement('span');
        el.style.cssText = 'position:fixed;pointer-events:none;opacity:0;will-change:transform,opacity;';
        poolContainer.appendChild(el);
        pool.push({ el, active: false });
    }
    
    let poolIndex = 0;
    function getPooledGlitter() {
        const item = pool[poolIndex];
        poolIndex = (poolIndex + 1) % POOL_SIZE;
        return item.el;
    }
    
    // Mouse move - glitter trail
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        const now = Date.now();
        if (now - lastSparkleTime > 80) {
            showGlitter(mouseX, mouseY);
            showGlitter(mouseX, mouseY); // double glitter
            lastSparkleTime = now;
        }
    });
    
    // Click - glitter burst
    document.addEventListener('click', (e) => {
        createGlitterBurst(e.clientX, e.clientY);
    });
    
    // Reuse pooled element for trail glitter
    function showGlitter(x, y) {
        const g = getPooledGlitter();
        const color = glitterColors[Math.floor(Math.random() * glitterColors.length)];
        g.textContent = glitterSymbols[Math.floor(Math.random() * glitterSymbols.length)];
        g.style.transition = 'none';
        g.style.left = (x + (Math.random() - 0.5) * 24) + 'px';
        g.style.top = (y + (Math.random() - 0.5) * 24) + 'px';
        g.style.color = color;
        g.style.fontSize = (10 + Math.random() * 8) + 'px';
        g.style.textShadow = '0 0 8px ' + color + ', 0 0 16px ' + color;
        g.style.opacity = '1';
        g.style.transform = 'scale(1) rotate(0deg) translateY(0)';
        
        // Force reflow to reset transition
        void g.offsetWidth;
        
        // Animate out
        g.style.transition = 'all 0.6s ease-out';
        g.style.opacity = '0';
        g.style.transform = 'scale(0) rotate(140deg) translateY(-25px)';
    }
    
    // Click burst - 12 glitter symbols
    function createGlitterBurst(x, y) {
        const burstCount = 12;
        for (let i = 0; i < burstCount; i++) {
            const angle = (i / burstCount) * Math.PI * 2;
            const dist = 30 + Math.random() * 45;
            const g = getPooledGlitter();
            const color = glitterColors[Math.floor(Math.random() * glitterColors.length)];
            g.textContent = glitterSymbols[Math.floor(Math.random() * glitterSymbols.length)];
            g.style.transition = 'none';
            g.style.left = x + 'px';
            g.style.top = y + 'px';
            g.style.color = color;
            g.style.fontSize = (10 + Math.random() * 8) + 'px';
            g.style.textShadow = '0 0 10px ' + color + ', 0 0 20px ' + color;
            g.style.opacity = '1';
            g.style.transform = 'scale(1)';
            
            void g.offsetWidth;
            
            g.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            g.style.left = (x + Math.cos(angle) * dist) + 'px';
            g.style.top = (y + Math.sin(angle) * dist) + 'px';
            g.style.opacity = '0';
            g.style.transform = 'scale(0) rotate(' + (Math.random() * 180) + 'deg)';
        }
    }
    
    // Smooth cursor movement
    function animateCursor() {
        dotX += (mouseX - dotX) * dotSpeed;
        dotY += (mouseY - dotY) * dotSpeed;
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top = dotY + 'px';
        
        outlineX += (mouseX - outlineX) * outlineSpeed;
        outlineY += (mouseY - outlineY) * outlineSpeed;
        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Hover effects on interactive elements
    document.querySelectorAll('a, button, .product-card, .product-card-new, .feature-card, .pricing-card, .panel-tab, .card-cta, .product-btn, .cc-action-btn, .cc-tab').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorDot.classList.add('hover');
            cursorOutline.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursorDot.classList.remove('hover');
            cursorOutline.classList.remove('hover');
        });
    });
    
    // Click active state
    document.addEventListener('mousedown', () => {
        cursorDot.classList.add('active');
        cursorOutline.classList.add('active');
    });
    document.addEventListener('mouseup', () => {
        cursorDot.classList.remove('active');
        cursorOutline.classList.remove('active');
    });
}

/* ============ DALA-STYLE FLOATING TRIANGLE PARTICLES ============ */
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;
    
    // Smooth mouse tracking for camera parallax
    var mouse = { x: 0.5, y: 0.5, smoothX: 0.5, smoothY: 0.5 };
    document.addEventListener('mousemove', function(e) {
        mouse.x = e.clientX / w;
        mouse.y = e.clientY / h;
    });
    
    window.addEventListener('resize', function() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    });
    
    // ===== BACKGROUND PARALLAX - moves bg-effects, bg-grid with mouse =====
    var bgEffects = document.querySelector('.bg-effects');
    var bgGrid = document.querySelector('.bg-grid');
    
    // Color palette
    var colors = [
        { r: 168, g: 85, b: 247 },
        { r: 139, g: 92, b: 246 },
        { r: 192, g: 132, b: 252 },
        { r: 6, g: 182, b: 212 },
        { r: 244, g: 114, b: 182 },
        { r: 250, g: 204, b: 21 },
        { r: 52, g: 211, b: 153 },
        { r: 255, g: 255, b: 255 }
    ];
    
    var particles = [];
    var particleCount = 120;
    
    function createParticle() {
        var color = colors[Math.floor(Math.random() * colors.length)];
        var size = Math.random() * 12 + 4;
        var type = Math.random();
        // Depth layers: 0=very far, 1=very close
        var depth = Math.random();
        return {
            // Base position (center of world)
            x: Math.random() * (w + 200) - 100,
            y: Math.random() * (h + 200) - 100,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            size: size * (0.5 + depth * 0.8),
            color: color,
            opacity: (0.08 + depth * 0.35),
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.012,
            type: type < 0.6 ? 'triangle' : (type < 0.8 ? 'diamond' : 'circle'),
            filled: Math.random() < 0.3,
            pulse: Math.random() * Math.PI * 2,
            pulseSpeed: Math.random() * 0.015 + 0.005,
            depth: depth
        };
    }
    
    for (var i = 0; i < particleCount; i++) {
        particles.push(createParticle());
    }
    
    function drawTriangle(x, y, size, rotation, filled) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.lineTo(-size * 0.866, size * 0.5);
        ctx.lineTo(size * 0.866, size * 0.5);
        ctx.closePath();
        if (filled) ctx.fill();
        else ctx.stroke();
        ctx.restore();
    }
    
    function drawDiamond(x, y, size, rotation, filled) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.lineTo(size * 0.6, 0);
        ctx.lineTo(0, size);
        ctx.lineTo(-size * 0.6, 0);
        ctx.closePath();
        if (filled) ctx.fill();
        else ctx.stroke();
        ctx.restore();
    }
    
    function animate() {
        ctx.clearRect(0, 0, w, h);
        
        // Smooth the mouse position (lerp) for fluid motion
        mouse.smoothX += (mouse.x - mouse.smoothX) * 0.04;
        mouse.smoothY += (mouse.y - mouse.smoothY) * 0.04;
        
        // Camera offset from center (mouse at center = 0, edges = ±1)
        var camX = (mouse.smoothX - 0.5) * 2;
        var camY = (mouse.smoothY - 0.5) * 2;
        
        // ===== Move the CSS background layers with parallax =====
        if (bgEffects) {
            bgEffects.style.transform = 'translate(' + (camX * -12) + 'px, ' + (camY * -12) + 'px) rotateX(' + (camY * 1.5) + 'deg) rotateY(' + (camX * -1.5) + 'deg)';
        }
        if (bgGrid) {
            bgGrid.style.transform = 'translate(' + (camX * -25) + 'px, ' + (camY * -25) + 'px)';
        }
        
        // ===== Draw particles with depth-based parallax =====
        for (var i = 0; i < particles.length; i++) {
            var p = particles[i];
            
            // Pulse
            p.pulse += p.pulseSpeed;
            var pulseFactor = 0.85 + Math.sin(p.pulse) * 0.15;
            
            // Gentle drift
            p.x += p.vx;
            p.y += p.vy;
            p.vx += (Math.random() - 0.5) * 0.01;
            p.vy += (Math.random() - 0.5) * 0.01;
            p.vx *= 0.99;
            p.vy *= 0.99;
            
            // Wrap around (with margin for parallax offset)
            var margin = 80;
            if (p.x < -margin) p.x = w + margin;
            if (p.x > w + margin) p.x = -margin;
            if (p.y < -margin) p.y = h + margin;
            if (p.y > h + margin) p.y = -margin;
            
            // Rotate
            p.rotation += p.rotSpeed;
            
            // ===== PARALLAX: offset particle position based on depth & mouse =====
            // Deeper particles (depth closer to 0) move less, closer ones move more
            var parallaxStrength = 40 + p.depth * 60; // 40px to 100px range
            var drawX = p.x + camX * parallaxStrength;
            var drawY = p.y + camY * parallaxStrength;
            
            // Draw
            var currentSize = p.size * pulseFactor;
            var c = p.color;
            var alpha = p.opacity * pulseFactor;
            
            ctx.lineWidth = p.depth > 0.5 ? 1.5 : 0.8;
            ctx.strokeStyle = 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + alpha + ')';
            ctx.fillStyle = 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + (alpha * 0.5) + ')';
            ctx.shadowBlur = 0;
            
            if (p.type === 'triangle') {
                drawTriangle(drawX, drawY, currentSize, p.rotation, p.filled);
            } else if (p.type === 'diamond') {
                drawDiamond(drawX, drawY, currentSize, p.rotation, p.filled);
            } else {
                ctx.beginPath();
                ctx.arc(drawX, drawY, currentSize * 0.35, 0, Math.PI * 2);
                if (p.filled) ctx.fill();
                else ctx.stroke();
            }
        }
        
        requestAnimationFrame(animate);
    }
    animate();
}

/* ============ THREE.JS 3D SCENE ============ */
function init3DScene() {
    const container = document.getElementById('three-container');
    if (!container || typeof THREE === 'undefined') return;
    
    // Setup - optimized for performance
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(1); // Fixed pixel ratio for performance
    container.appendChild(renderer.domElement);
    
    // Create floating shapes - reduced count
    const shapes = [];
    const geometries = [
        new THREE.IcosahedronGeometry(1, 0),
        new THREE.OctahedronGeometry(1, 0),
        new THREE.TetrahedronGeometry(1, 0)
    ];
    
    for (let i = 0; i < 6; i++) {
        const geometry = geometries[Math.floor(Math.random() * geometries.length)];
        const material = new THREE.MeshBasicMaterial({
            color: new THREE.Color().setHSL(Math.random() * 0.2 + 0.7, 1, 0.5),
            wireframe: true,
            transparent: true,
            opacity: 0.12
        });
        
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(
            (Math.random() - 0.5) * 50,
            (Math.random() - 0.5) * 50,
            (Math.random() - 0.5) * 30 - 10
        );
        mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        mesh.userData = {
            rotSpeed: { x: (Math.random() - 0.5) * 0.01, y: (Math.random() - 0.5) * 0.01 },
            floatSpeed: Math.random() * 0.3 + 0.3,
            floatOffset: Math.random() * Math.PI * 2
        };
        
        scene.add(mesh);
        shapes.push(mesh);
    }
    
    camera.position.z = 20;
    
    // Mouse movement
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });
    
    // Animation - throttled
    let time = 0;
    function animate() {
        time += 0.008;
        
        shapes.forEach(shape => {
            shape.rotation.x += shape.userData.rotSpeed.x;
            shape.rotation.y += shape.userData.rotSpeed.y;
            shape.position.y += Math.sin(time * shape.userData.floatSpeed + shape.userData.floatOffset) * 0.01;
        });
        
        camera.position.x += (mouseX * 4 - camera.position.x) * 0.03;
        camera.position.y += (-mouseY * 4 - camera.position.y) * 0.03;
        camera.lookAt(scene.position);
        
        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    }
    animate();
    
    // Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

/* ============ SIDE PANEL WITH SCROLL SPY ============ */
function initSidePanel() {
    const panel = document.querySelector('.side-panel');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const tabs = document.querySelectorAll('.panel-tab');
    
    if (!panel) return;
    
    // Mobile menu toggle
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            panel.classList.toggle('mobile-open');
            const icon = mobileMenuBtn.querySelector('i');
            if (panel.classList.contains('mobile-open')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Scroll Spy - Highlight active section in nav
    const sections = document.querySelectorAll('section[id], .hero[id]');
    const navLinks = document.querySelectorAll('.panel-tab[data-section]');
    
    function updateActiveNav() {
        let currentSection = 'home';
        const scrollPos = window.scrollY + 150;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        
        // Find the current section based on scroll position
        let foundSection = false;
        let closestSection = null;
        let closestDistance = Infinity;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const sectionMiddle = sectionTop + (sectionHeight / 2);
            
            // Calculate distance from current scroll to section middle
            const distance = Math.abs(scrollPos - sectionMiddle);
            
            // Check if we're in this section
            if (scrollPos >= sectionTop - 50 && scrollPos < sectionTop + sectionHeight + 50) {
                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestSection = sectionId;
                    foundSection = true;
                }
            }
        });
        
        if (closestSection) {
            currentSection = closestSection;
        }
        
        // If at the very top, always show home
        if (window.scrollY < 100) {
            currentSection = 'home';
            foundSection = true;
        }
        
        // If we're past all sections (in footer area), keep the last valid section active
        if (!foundSection && sections.length > 0) {
            const lastSection = Array.from(sections).reverse().find(section => {
                const id = section.getAttribute('id');
                return document.querySelector(`.panel-tab[data-section="${id}"]`);
            });
            if (lastSection) {
                currentSection = lastSection.getAttribute('id');
            }
        }
        
        // Update active class immediately
        navLinks.forEach(link => {
            const section = link.getAttribute('data-section');
            if (section === currentSection) {
                if (!link.classList.contains('active')) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    }
    
    // Immediate scroll handler with debounce
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (window._isNavScrolling) return;
        
        // Update immediately for responsiveness
        updateActiveNav();
        
        // Also debounce for final check
        if (scrollTimeout) clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            updateActiveNav();
        }, 100);
    }, { passive: true });
    
    // Initial check
    updateActiveNav();
    
    // Tab click effects — premium animations
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            // Only update active for internal links
            if (tab.getAttribute('data-section')) {
                navLinks.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
            }
            
            // Create positioned ripple effect
            const rect = tab.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.className = 'tab-ripple';
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
            tab.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
            
            // Icon bounce animation — smooth, no CSS conflict
            const icon = tab.querySelector('.tab-icon');
            if (icon && typeof gsap !== 'undefined') {
                gsap.killTweensOf(icon);
                gsap.timeline({ overwrite: true })
                    .to(icon, { scale: 0.8, duration: 0.1, ease: 'power2.in' })
                    .to(icon, { scale: 1.1, duration: 0.2, ease: 'back.out(2)' })
                    .to(icon, { scale: 1, duration: 0.15, ease: 'power1.out' });
            }
            
            // Text slide effect
            const text = tab.querySelector('.tab-text');
            if (text && typeof gsap !== 'undefined') {
                gsap.killTweensOf(text);
                gsap.fromTo(text, 
                    { x: -3, opacity: 0.6 },
                    { x: 0, opacity: 1, duration: 0.35, ease: 'power2.out', overwrite: true }
                );
            }
            
            // Close panel on mobile
            if (window.innerWidth < 768) {
                panel.classList.remove('mobile-open');
                if (mobileMenuBtn) {
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });
    
    // Add ripple animation style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to { transform: scale(30); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

/* ============ COUNTER ANIMATION ============ */
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.dataset.target);
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * easeOut);
            
            counter.textContent = current.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };
        
        requestAnimationFrame(updateCounter);
    };
    
    // Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

/* ============ SCROLL ANIMATIONS ============ */
function initScrollAnimations() {
    // Check if GSAP is available
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        initBasicScrollAnimations();
        return;
    }
    
    gsap.registerPlugin(ScrollTrigger);
    
    // --- ARC STUDIOS STYLE: staggered hero reveal with clip-path ---
    const heroTl = gsap.timeline({ delay: 2.6 });
    
    // Each title line reveals by unmasking upward
    heroTl.fromTo('.title-line', 
        { clipPath: 'inset(100% 0 0 0)', y: 60 },
        { clipPath: 'inset(0% 0 0 0)', y: 0, duration: 1.2, ease: 'power4.out', stagger: 0.15 }
    );
    // Tagline fades up smoothly
    heroTl.fromTo('.hero-tagline',
        { clipPath: 'inset(100% 0 0 0)', y: 30, opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
        '-=0.6'
    );
    // Description slides up
    heroTl.fromTo('.hero-description',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
        '-=0.5'
    );
    // Buttons stagger in
    heroTl.fromTo('.hero-buttons .btn-primary, .hero-buttons .btn-secondary',
        { y: 30, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', stagger: 0.12 },
        '-=0.4'
    );
    // Stats counter area
    heroTl.fromTo('.hero-stats',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.3'
    );
    
    // Hero 3D section entrance
    gsap.from('.hero-3d-section', {
        x: 100,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out',
        delay: 3
    });

    // ============ COMMAND CENTER INTERACTIVITY ============

    // --- Mouse tilt on command center ---
    const ccEl = document.getElementById('commandCenter');
    if (ccEl) {
        const ccParent = ccEl.closest('.hero-3d-section');
        if (ccParent) {
            ccParent.addEventListener('mousemove', (e) => {
                const rect = ccParent.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                gsap.to(ccEl, {
                    rotateY: x * 10,
                    rotateX: -y * 6,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            });
            ccParent.addEventListener('mouseleave', () => {
                gsap.to(ccEl, { rotateY: 0, rotateX: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' });
            });
        }
    }

    // === INTERACTIVE TAB SWITCHING ===
    const tabs = document.querySelectorAll('.cc-tab');
    const panels = document.querySelectorAll('.cc-tab-panel');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            const targetPanel = document.querySelector(`.cc-tab-panel[data-panel="${target}"]`);
            if (targetPanel) targetPanel.classList.add('active');
        });
    });

    // --- Terminal typing loop ---
    const terminalBody = document.getElementById('terminalBody');
    const typingLine = document.getElementById('typingLine');
    if (terminalBody && typingLine) {
        const commands = [
            {
                cmd: 'load --module esp --type box',
                flags: ['--module', '--type'],
                response: { type: 'success', icon: 'fa-eye', text: 'ESP Box overlay activated' }
            },
            {
                cmd: 'status --check antiban',
                flags: ['--check'],
                response: { type: 'success', icon: 'fa-shield-alt', text: 'Anti-ban shield — integrity 100%' }
            },
            {
                cmd: 'connect --server asia-sg2',
                flags: ['--server'],
                response: { type: 'info', icon: 'fa-wifi', text: 'Connected — ping 8ms, packet loss 0%' }
            },
            {
                cmd: 'update --force --silent',
                flags: ['--force', '--silent'],
                response: { type: 'success', icon: 'fa-download', text: 'Updated to v4.2.1 — changelog loaded' }
            },
            {
                cmd: 'deploy --module chams --skin rgb',
                flags: ['--module', '--skin'],
                response: { type: 'success', icon: 'fa-palette', text: 'RGB Chams deployed — glow enabled' }
            },
            {
                cmd: 'scan --lobby --players',
                flags: ['--lobby', '--players'],
                response: { type: 'info', icon: 'fa-search', text: 'Scanning... 52 players found in lobby' }
            },
            {
                cmd: 'config --preset tournament',
                flags: ['--preset'],
                response: { type: 'success', icon: 'fa-trophy', text: 'Tournament preset loaded — all limits active' }
            },
            {
                cmd: 'boost --fps --unlimited',
                flags: ['--fps', '--unlimited'],
                response: { type: 'success', icon: 'fa-tachometer-alt', text: 'FPS Boost engaged — running at 120fps' }
            },
            {
                cmd: 'stealth --mode ghost',
                flags: ['--mode'],
                response: { type: 'success', icon: 'fa-ghost', text: 'Ghost mode active — completely invisible' }
            },
            {
                cmd: 'health --regen --speed fast',
                flags: ['--regen', '--speed'],
                response: { type: 'success', icon: 'fa-heartbeat', text: 'Auto-regen enabled — healing 200hp/s' }
            }
        ];
        let cmdIndex = 0;

        function typeCommand() {
            const { cmd, flags, response } = commands[cmdIndex % commands.length];
            cmdIndex++;
            let charIdx = 0;
            typingLine.innerHTML = '<span class="cc-prompt">❯</span> <span class="cc-cursor">|</span>';

            const typingInterval = setInterval(() => {
                if (charIdx < cmd.length) {
                    let currentText = cmd.substring(0, charIdx + 1);
                    let colored = currentText;
                    flags.forEach(f => {
                        colored = colored.replace(f, '<span class="cc-flag">' + f + '</span>');
                    });
                    colored = colored.replace(/^(\S+)/, '<span class="cc-cmd">$1</span>');
                    typingLine.innerHTML = '<span class="cc-prompt">❯</span> ' + colored + '<span class="cc-cursor">|</span>';
                    charIdx++;
                } else {
                    clearInterval(typingInterval);
                    setTimeout(() => {
                        let finalCmd = cmd;
                        flags.forEach(f => {
                            finalCmd = finalCmd.replace(f, '<span class="cc-flag">' + f + '</span>');
                        });
                        finalCmd = finalCmd.replace(/^(\S+)/, '<span class="cc-cmd">$1</span>');

                        const cmdLine = document.createElement('div');
                        cmdLine.className = 'cc-line';
                        cmdLine.innerHTML = '<span class="cc-prompt">❯</span> ' + finalCmd;
                        terminalBody.insertBefore(cmdLine, typingLine);

                        const resLine = document.createElement('div');
                        resLine.className = 'cc-line cc-line--' + response.type;
                        resLine.innerHTML = '<i class="fas ' + response.icon + '"></i> ' + response.text;
                        resLine.style.opacity = '0';
                        terminalBody.insertBefore(resLine, typingLine);
                        gsap.to(resLine, { opacity: 1, duration: 0.3, delay: 0.1 });

                        typingLine.innerHTML = '<span class="cc-prompt">❯</span> <span class="cc-cursor">|</span>';
                        terminalBody.scrollTop = terminalBody.scrollHeight;

                        const allLines = terminalBody.querySelectorAll('.cc-line:not(.cc-line--typing):not(.cc-line--ascii)');
                        if (allLines.length > 14) {
                            allLines[0].remove();
                            allLines[1].remove();
                        }

                        setTimeout(typeCommand, 2500);
                    }, 400);
                }
            }, 45 + Math.random() * 25);
        }

        setTimeout(typeCommand, 4500);
    }

    // === INTERACTIVE ACTION BUTTONS ===
    const actionBtns = document.querySelectorAll('.cc-action-btn');
    actionBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Optimized ripple effect
            const ripple = document.createElement('span');
            ripple.className = 'cc-ripple';
            const rect = btn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height) * 1.5;
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
            btn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 400);

            // Execute the command in terminal
            const cmd = btn.dataset.cmd;
            if (terminalBody && typingLine) {
                const cmdLine = document.createElement('div');
                cmdLine.className = 'cc-line';
                let coloredCmd = cmd.replace(/--\S+/g, '<span class="cc-flag">$&</span>');
                coloredCmd = coloredCmd.replace(/^(\S+)/, '<span class="cc-cmd">$1</span>');
                cmdLine.innerHTML = '<span class="cc-prompt">❯</span> ' + coloredCmd;
                terminalBody.insertBefore(cmdLine, typingLine);

                // Generate response
                const responses = {
                    'help': { type: 'info', icon: 'fa-book', text: 'Available: load, scan, deploy, connect, status, config, boost, stealth' },
                    'status': { type: 'success', icon: 'fa-check-circle', text: 'All 7 modules active — system healthy — no threats detected' },
                    'deploy --all': { type: 'success', icon: 'fa-rocket', text: 'Deploying all modules... 7/7 activated successfully' },
                    'scan --lobby': { type: 'info', icon: 'fa-search', text: 'Scanning lobby... ' + (40 + Math.floor(Math.random() * 20)) + ' players found' },
                    'boost --fps': { type: 'success', icon: 'fa-tachometer-alt', text: 'FPS Boost MAX — running at ' + (90 + Math.floor(Math.random() * 50)) + ' fps' }
                };
                const res = responses[cmd] || { type: 'success', icon: 'fa-check', text: 'Command executed successfully' };
                
                setTimeout(() => {
                    const resLine = document.createElement('div');
                    resLine.className = 'cc-line cc-line--' + res.type;
                    resLine.innerHTML = '<i class="fas ' + res.icon + '"></i> ' + res.text;
                    resLine.style.opacity = '0';
                    terminalBody.insertBefore(resLine, typingLine);
                    gsap.to(resLine, { opacity: 1, duration: 0.3 });
                    terminalBody.scrollTop = terminalBody.scrollHeight;
                }, 200);

                // Switch to main tab
                tabs.forEach(t => t.classList.remove('active'));
                panels.forEach(p => p.classList.remove('active'));
                document.querySelector('.cc-tab[data-tab="main"]')?.classList.add('active');
                document.querySelector('.cc-tab-panel[data-panel="main"]')?.classList.add('active');
            }
        });
    });

    // === LIVE LOGS TAB ===
    const logsBody = document.getElementById('logsBody');
    if (logsBody) {
        const logMessages = [
            { level: 'info', msg: 'Heartbeat sent — server acknowledged' },
            { level: 'ok', msg: 'Module integrity check passed' },
            { level: 'info', msg: 'Player position updated — delta 0.03ms' },
            { level: 'warn', msg: 'High memory usage detected — 78% utilized' },
            { level: 'ok', msg: 'Anti-cheat bypass refreshed — token valid' },
            { level: 'info', msg: 'Packet encryption rotated — AES-256-GCM' },
            { level: 'ok', msg: 'ESP overlay rendered — 48 entities tracked' },
            { level: 'info', msg: 'Server keepalive — latency 9ms' },
            { level: 'warn', msg: 'GPU temp elevated — 72°C' },
            { level: 'ok', msg: 'Aim correction applied — deviation 0.02°' },
            { level: 'info', msg: 'Lobby sync complete — 52 players loaded' },
            { level: 'err', msg: 'Connection timeout — retrying in 2s...' },
            { level: 'ok', msg: 'Reconnected successfully — session restored' },
            { level: 'info', msg: 'Skin changer applied — 3 custom skins active' },
            { level: 'ok', msg: 'Speed hack within safe limits — ratio 1.08x' },
        ];
        let logIdx = 0;

        function addLogEntry() {
            const log = logMessages[logIdx % logMessages.length];
            logIdx++;
            const now = new Date();
            const time = now.toLocaleTimeString('en-US', { hour12: false });

            const el = document.createElement('div');
            el.className = 'cc-log-entry';
            el.innerHTML = `
                <span class="cc-log-time">${time}</span>
                <span class="cc-log-level ${log.level}">${log.level.toUpperCase()}</span>
                <span class="cc-log-msg">${log.msg}</span>
            `;
            logsBody.appendChild(el);
            logsBody.scrollTop = logsBody.scrollHeight;

            // Keep max 20 entries
            while (logsBody.children.length > 20) {
                logsBody.children[1].remove(); // keep the comment header
            }
        }

        // Add log entries periodically
        setTimeout(() => {
            addLogEntry();
            setInterval(addLogEntry, 2500);
        }, 3000);
    }

    // === MONITOR TAB — WAVE CANVAS ===
    const waveCanvas = document.getElementById('waveCanvas');
    if (waveCanvas) {
        const ctx = waveCanvas.getContext('2d');
        let wavePhase = 0;
        const waveData = [];
        for (let i = 0; i < 100; i++) waveData.push(40 + Math.random() * 20);

        function drawWave() {
            const w = waveCanvas.width;
            const h = waveCanvas.height;
            ctx.clearRect(0, 0, w, h);

            // Push new data point
            waveData.push(30 + Math.random() * 40 + Math.sin(wavePhase * 0.05) * 10);
            if (waveData.length > 100) waveData.shift();
            wavePhase++;

            // Draw the wave
            ctx.beginPath();
            ctx.moveTo(0, h);
            for (let i = 0; i < waveData.length; i++) {
                const x = (i / (waveData.length - 1)) * w;
                const y = h - (waveData[i] / 80) * h;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = 'rgba(168, 85, 247, 0.5)';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Fill under curve
            ctx.lineTo(w, h);
            ctx.lineTo(0, h);
            ctx.closePath();
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0, 'rgba(168, 85, 247, 0.12)');
            grad.addColorStop(1, 'rgba(168, 85, 247, 0.01)');
            ctx.fillStyle = grad;
            ctx.fill();

            // Draw glow line on top
            ctx.beginPath();
            for (let i = 0; i < waveData.length; i++) {
                const x = (i / (waveData.length - 1)) * w;
                const y = h - (waveData[i] / 80) * h;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = 'rgba(168, 85, 247, 0.8)';
            ctx.lineWidth = 1;
            ctx.shadowColor = 'rgba(168, 85, 247, 0.5)';
            ctx.shadowBlur = 8;
            ctx.stroke();
            ctx.shadowBlur = 0;

            requestAnimationFrame(drawWave);
        }
        drawWave();
    }

    // === MONITOR BAR ANIMATIONS ===
    const monitorBars = document.querySelectorAll('.cc-monitor-bar__fill');
    monitorBars.forEach(bar => {
        const val = parseInt(bar.dataset.val);
        bar.style.width = val + '%';
    });

    // Fluctuate monitor values
    setInterval(() => {
        const cpuEl = document.getElementById('monCpu');
        const ramEl = document.getElementById('monRam');
        const gpuEl = document.getElementById('monGpu');
        const netEl = document.getElementById('monNet');
        const latEl = document.getElementById('monLatency');

        if (cpuEl) {
            const v = 15 + Math.floor(Math.random() * 25);
            cpuEl.textContent = v + '%';
            const bar = cpuEl.closest('.cc-monitor-card')?.querySelector('.cc-monitor-bar__fill');
            if (bar) bar.style.width = v + '%';
        }
        if (ramEl) {
            const v = 35 + Math.floor(Math.random() * 20);
            ramEl.textContent = v + '%';
            const bar = ramEl.closest('.cc-monitor-card')?.querySelector('.cc-monitor-bar__fill');
            if (bar) bar.style.width = v + '%';
        }
        if (gpuEl) {
            const v = 55 + Math.floor(Math.random() * 25);
            gpuEl.textContent = v + '%';
            const bar = gpuEl.closest('.cc-monitor-card')?.querySelector('.cc-monitor-bar__fill');
            if (bar) bar.style.width = v + '%';
        }
        if (netEl) {
            const v = 20 + Math.floor(Math.random() * 30);
            netEl.textContent = v + '%';
            const bar = netEl.closest('.cc-monitor-card')?.querySelector('.cc-monitor-bar__fill');
            if (bar) bar.style.width = v + '%';
        }
        if (latEl) {
            latEl.textContent = (6 + Math.floor(Math.random() * 12)) + 'ms';
        }
    }, 3000);

    // === UPTIME COUNTER ===
    const uptimeEl = document.getElementById('ccUptime');
    if (uptimeEl) {
        let uptimeSeconds = 0;
        setInterval(() => {
            uptimeSeconds++;
            const h = String(Math.floor(uptimeSeconds / 3600)).padStart(2, '0');
            const m = String(Math.floor((uptimeSeconds % 3600) / 60)).padStart(2, '0');
            const s = String(uptimeSeconds % 60).padStart(2, '0');
            uptimeEl.textContent = `${h}:${m}:${s}`;
        }, 1000);
    }

    // --- Live ping jitter ---
    const pingEl = document.getElementById('pingValue');
    if (pingEl) {
        setInterval(() => {
            const ping = Math.floor(8 + Math.random() * 14);
            pingEl.textContent = ping + 'ms';
        }, 2000);
    }

    // --- Live online count ---
    const onlineEl = document.getElementById('onlineCount');
    if (onlineEl) {
        let onlineBase = 2847;
        setInterval(() => {
            onlineBase += Math.floor(Math.random() * 7) - 3;
            onlineBase = Math.max(2700, Math.min(3100, onlineBase));
            onlineEl.textContent = onlineBase.toLocaleString();
        }, 3000);
    }

    // --- Live notification toasts ---
    const notifsContainer = document.getElementById('ccNotifications');
    if (notifsContainer) {
        const notifications = [
            { icon: 'fa-user-plus', color: 'green', text: '<strong>Player_X</strong> joined lobby' },
            { icon: 'fa-rocket', color: 'purple', text: '<strong>Aimbot v3</strong> deployed' },
            { icon: 'fa-shield-alt', color: 'cyan', text: 'Anti-ban <strong>shield active</strong>' },
            { icon: 'fa-download', color: 'pink', text: 'Module <strong>updated</strong> to v4.2' },
            { icon: 'fa-check-circle', color: 'green', text: '<strong>ESP overlay</strong> enabled' },
            { icon: 'fa-bolt', color: 'purple', text: 'Speed hack <strong>engaged</strong>' },
            { icon: 'fa-globe', color: 'cyan', text: 'Server <strong>Asia-SG2</strong> connected' },
            { icon: 'fa-star', color: 'pink', text: '<strong>5-star</strong> review received' },
            { icon: 'fa-crown', color: 'purple', text: '<strong>Premium</strong> subscription activated' },
            { icon: 'fa-users', color: 'green', text: '<strong>50K+</strong> users milestone!' }
        ];
        const userNames = ['Shadow', 'Blaze', 'Kira', 'Nova', 'Ghost', 'Reaper', 'Venom', 'Storm', 'Hawk', 'Phoenix'];
        let notifIdx = 0;

        function spawnNotification() {
            const n = notifications[notifIdx % notifications.length];
            notifIdx++;
            let text = n.text.replace('Player_X', userNames[Math.floor(Math.random() * userNames.length)]);

            const el = document.createElement('div');
            el.className = 'cc-notif';
            el.innerHTML = `
                <div class="cc-notif__icon ${n.color}"><i class="fas ${n.icon}"></i></div>
                <div class="cc-notif__text">${text}</div>
            `;
            notifsContainer.appendChild(el);
            setTimeout(() => { if (el.parentNode) el.remove(); }, 4500);
            while (notifsContainer.children.length > 3) {
                notifsContainer.firstChild.remove();
            }
        }

        setTimeout(() => {
            spawnNotification();
            setInterval(spawnNotification, 5000);
        }, 5000);
    }

    // Card entrance animation
    gsap.from('.cc-card', {
        y: 40,
        opacity: 0,
        scale: 0.95,
        duration: 1.2,
        ease: 'power3.out',
        delay: 2.6
    });
    gsap.from('.cc-ambient', {
        opacity: 0,
        scale: 0.8,
        duration: 1.8,
        ease: 'power2.out',
        delay: 2.8
    });
    
    // ============ SCROLL + MOUSE BACKGROUND PARALLAX ============
    
    // BG-effects container: slow vertical parallax on scroll
    gsap.to('.bg-effects', {
        y: -120,
        ease: 'none',
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 2
        }
    });
    
    // BG gradient: drift on scroll
    gsap.to('.bg-gradient', {
        y: -300,
        x: 60,
        rotation: 8,
        scale: 1.15,
        ease: 'none',
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 3
        }
    });
    
    // BG grid: slower scroll parallax
    gsap.to('.bg-grid', {
        y: -200,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 2.5
        }
    });
    
    // Particles canvas: subtle drift
    gsap.to('#particles-canvas', {
        y: -150,
        opacity: 0.5,
        ease: 'none',
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.8
        }
    });
    
    // Three.js container: medium drift
    gsap.to('#three-container', {
        y: -180,
        scale: 0.9,
        ease: 'none',
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 2.2
        }
    });
    
    // Each orb parallax
    gsap.utils.toArray('.orb').forEach((orb, i) => {
        const direction = i % 2 === 0 ? 1 : -1;
        gsap.to(orb, {
            y: () => -150 * (i + 1),
            x: () => direction * 40 * (i + 1),
            ease: 'none',
            scrollTrigger: {
                trigger: 'body',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1.5 + i * 0.5
            }
        });
    });
    
    // Floating anime gifs parallax
    gsap.utils.toArray('.anime-gif').forEach((gif, i) => {
        gsap.to(gif, {
            y: -200 * (i + 1),
            ease: 'none',
            scrollTrigger: {
                trigger: 'body',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 2 + i
            }
        });
    });
    
    // --- MOUSE-DRIVEN BACKGROUND PARALLAX (background only, no content/sidebar) ---
    // Uses GSAP so it merges cleanly with ScrollTrigger scroll transforms.
    
    document.addEventListener('mousemove', (e) => {
        const mx = (e.clientX / window.innerWidth - 0.5) * 2;   // -1 to 1
        const my = (e.clientY / window.innerHeight - 0.5) * 2;
        
        // Background: deepest shift
        gsap.to('.bg-effects', {
            x: mx * -25,
            duration: 0.6,
            ease: 'power2.out',
            overwrite: 'auto'
        });
        
        // Particles
        gsap.to('#particles-canvas', {
            x: mx * -12,
            duration: 0.6,
            ease: 'power2.out',
            overwrite: 'auto'
        });
        
        // Three.js
        gsap.to('#three-container', {
            x: mx * -18,
            duration: 0.6,
            ease: 'power2.out',
            overwrite: 'auto'
        });
        
        // Anime GIFs
        gsap.to('.floating-anime-gifs', {
            x: mx * -8,
            duration: 0.6,
            ease: 'power2.out',
            overwrite: 'auto'
        });
        
        // Orbs
        gsap.to('.fantasy-orbs', {
            x: mx * -30,
            duration: 0.6,
            ease: 'power2.out',
            overwrite: 'auto'
        });
    });
    
    // --- PURPLE GRADIENT: fade out after hero section ---
    gsap.to('.bg-gradient', {
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'bottom 80%',
            end: 'bottom top',
            scrub: 1
        }
    });
    
    // Orbs also fade after hero
    gsap.to('.fantasy-orbs', {
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'bottom 50%',
            end: 'bottom top',
            scrub: 1
        }
    });
    
    // --- SECTION ZOOM TRANSITIONS (10% scale gaps) ---
    // Hero section scales down 10% when scrolling away
    gsap.to('.hero', {
        scale: 0.90,
        opacity: 0.5,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'center center',
            end: 'bottom top',
            scrub: true,
        }
    });
    
    document.getElementById("loginBtn").addEventListener("click", function() {
  // Redirect to login page or open modal
  
});

    // Each content section: scale 0.90 -> 1 -> 0.90
    const contentSections = gsap.utils.toArray('.products-section, .features-section, .pricing-section, .free-cheats-section, .courses-section, .about-section, .team-section, .contact-section');
    
    contentSections.forEach((section) => {
        // Enter: scale up from 90% to 100%
        gsap.fromTo(section, 
            { scale: 0.90, opacity: 0 },
            { 
                scale: 1, opacity: 1,
                ease: 'none',
                immediateRender: false,
                scrollTrigger: {
                    trigger: section,
                    start: 'top bottom',
                    end: 'top 50%',
                    scrub: true,
                }
            }
        );
        
        // Exit: scale down from 100% to 90%
        gsap.to(section, {
            scale: 0.90,
            opacity: 0.3,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
                trigger: section,
                start: 'bottom 50%',
                end: 'bottom top',
                scrub: true,
            }
        });
    });
    
    // Scroll snapping removed — Lenis handles smooth scroll natively
    
    // --- ARC STUDIOS STYLE: section headers with clip-path line reveals ---
    gsap.utils.toArray('.section-header').forEach(header => {
        const badge = header.querySelector('.section-badge');
        const title = header.querySelector('.section-title');
        const desc = header.querySelector('.section-desc');
        
        const headerTl = gsap.timeline({
            scrollTrigger: { trigger: header, start: 'top 88%', toggleActions: 'play none none reverse' }
        });
        
        // Badge scales in
        if (badge) {
            headerTl.fromTo(badge,
                { y: 20, opacity: 0, scale: 0.85 },
                { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' }
            );
        }
        // Title reveals with clip-path unmask
        if (title) {
            headerTl.fromTo(title,
                { clipPath: 'inset(100% 0 0 0)', y: 40 },
                { clipPath: 'inset(0% 0 0 0)', y: 0, duration: 1, ease: 'power4.out' },
                '-=0.3'
            );
        }
        // Description fades up
        if (desc) {
            headerTl.fromTo(desc,
                { y: 25, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
                '-=0.5'
            );
        }
    });
    
    // --- ARC STUDIOS STYLE: feature cards staggered slide-up ---
    const featureCards = gsap.utils.toArray('.feature-card');
    if (featureCards.length) {
        gsap.fromTo(featureCards, 
            { y: 80, opacity: 0, scale: 0.95 },
            { 
                y: 0, opacity: 1, scale: 1,
                duration: 0.9, 
                ease: 'power3.out',
                stagger: 0.12,
                scrollTrigger: {
                    trigger: '.features-grid',
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    }
    
    // Features showcase
    gsap.fromTo('.features-3d-showcase', 
        { x: 60, opacity: 0 },
        { 
            x: 0, opacity: 1, duration: 1, ease: 'power3.out',
            scrollTrigger: {
                trigger: '.features-showcase',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        }
    );
    
    // --- ARC STUDIOS STYLE: pricing cards staggered reveal ---
    const pricingCards = gsap.utils.toArray('.pricing-card');
    if (pricingCards.length) {
        gsap.fromTo(pricingCards, 
            { y: 70, opacity: 0, scale: 0.93 },
            { 
                y: 0, opacity: 1, scale: 1,
                duration: 0.9, 
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.pricing-grid',
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    }
    
    // --- COURSES: staggered card + perks reveal ---
    const courseCards = gsap.utils.toArray('.course-card');
    if (courseCards.length) {
        gsap.fromTo(courseCards, 
            { y: 70, opacity: 0, scale: 0.93 },
            { 
                y: 0, opacity: 1, scale: 1,
                duration: 1, 
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.courses-grid',
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    }
    const coursePerks = gsap.utils.toArray('.courses-perk');
    if (coursePerks.length) {
        gsap.fromTo(coursePerks,
            { y: 40, opacity: 0, scale: 0.95 },
            {
                y: 0, opacity: 1, scale: 1,
                duration: 0.7,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.courses-perks',
                    start: 'top 88%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    }
    
    // About section - smooth slide reveals
    gsap.fromTo('.about-content', 
        { x: -60, opacity: 0 },
        { 
            x: 0, opacity: 1, duration: 1, ease: 'power3.out',
            scrollTrigger: {
                trigger: '.about-grid',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        }
    );
    
    gsap.fromTo('.about-founder', 
        { x: 60, opacity: 0 },
        { 
            x: 0, opacity: 1, duration: 1, ease: 'power3.out',
            scrollTrigger: {
                trigger: '.about-grid',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        }
    );
    
    // CTA box - smooth scale entrance
    gsap.fromTo('.cta-box', 
        { y: 50, opacity: 0, scale: 0.95 },
        { 
            y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out',
            scrollTrigger: {
                trigger: '.cta-box',
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            }
        }
    );
    
    // Contact cards staggered reveal
    const contactCards = gsap.utils.toArray('.contact-card');
    if (contactCards.length) {
        gsap.fromTo(contactCards, 
            { y: 50, opacity: 0, scale: 0.95 },
            { 
                y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out',
                stagger: 0.1,
                scrollTrigger: {
                    trigger: '.contact-cards',
                    start: 'top 90%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    }
    
    // Team header reveal
    const teamHeader = document.querySelector('.team-header');
    if (teamHeader) {
        const thTl = gsap.timeline({
            scrollTrigger: {
                trigger: '.team-header',
                start: 'top 88%',
                toggleActions: 'play none none reverse'
            }
        });
        thTl.fromTo('.team-overline', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' })
            .fromTo('.team-headline', { clipPath: 'inset(100% 0 0 0)', y: 30 }, { clipPath: 'inset(0% 0 0 0)', y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.3')
            .fromTo('.team-sub', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.5');
    }

    // Crew spotlight founders reveal
    const teamLead = gsap.utils.toArray('.team-grid--lead .team-member');
    if (teamLead.length) {
        gsap.fromTo(teamLead, 
            { y: 60, opacity: 0, scale: 0.92 },
            { 
                y: 0, opacity: 1, scale: 1,
                duration: 1.1, ease: 'power3.out',
                stagger: 0.18,
                scrollTrigger: {
                    trigger: '.team-grid--lead',
                    start: 'top 88%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    }

    // Crew bento grid reveal
    const teamCore = gsap.utils.toArray('.team-grid--core .team-member');
    if (teamCore.length) {
        gsap.fromTo(teamCore, 
            { y: 45, opacity: 0, scale: 0.93 },
            { 
                y: 0, opacity: 1, scale: 1,
                duration: 0.9, ease: 'power3.out',
                stagger: 0.12,
                scrollTrigger: {
                    trigger: '.team-grid--core',
                    start: 'top 90%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    }
    
    // About stats row
    const aboutStats = gsap.utils.toArray('.about-stat');
    if (aboutStats.length) {
        gsap.fromTo(aboutStats, 
            { y: 30, opacity: 0 },
            { 
                y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
                stagger: 0.12,
                scrollTrigger: {
                    trigger: '.about-stats-row',
                    start: 'top 92%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    }
    
    // Exclusive members entrance
    const exMembers = gsap.utils.toArray('.team-exclusive__member');
    if (exMembers.length) {
        gsap.fromTo('.team-exclusive__divider',
            { opacity: 0, scaleX: 0.5 },
            { opacity: 1, scaleX: 1, duration: 0.8, ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.team-exclusive',
                    start: 'top 90%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
        gsap.fromTo(exMembers,
            { y: 30, opacity: 0, scale: 0.9 },
            { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out',
                stagger: 0.1,
                scrollTrigger: {
                    trigger: '.team-exclusive__row',
                    start: 'top 92%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    }
    
    // Footer massive text - Arc Studios clip-path reveal
    const massiveWords = gsap.utils.toArray('.massive-word');
    if (massiveWords.length) {
        gsap.fromTo(massiveWords, 
            { clipPath: 'inset(100% 0 0 0)', y: 60 },
            { 
                clipPath: 'inset(0% 0 0 0)', y: 0,
                duration: 1.2, ease: 'power4.out',
                stagger: 0.1,
                scrollTrigger: {
                    trigger: '.footer-massive',
                    start: 'top 95%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    }
    
    // (Background parallax already handled above in the main parallax system)
}

// Fallback scroll animations without GSAP
function initBasicScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.section-header, .product-card, .feature-card, .pricing-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add animation class styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

/* ============ ADVANCED TILT + MAGNETIC HOVER + GLOW FOLLOW ============ */
function initTiltEffect() {
    if (typeof gsap === 'undefined') return;
    
    // --- ENHANCED 3D TILT for all interactive cards ---
    const tiltTargets = document.querySelectorAll('.feature-card, .pricing-card, .team-member');
    
    tiltTargets.forEach(card => {
        // Add glow follow element
        const glow = document.createElement('div');
        glow.className = 'glow-follow';
        card.style.position = 'relative';
        card.style.overflow = 'hidden';
        card.appendChild(glow);
        
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;
            
            gsap.to(card, {
                rotateX: rotateX,
                rotateY: rotateY,
                transformPerspective: 1000,
                scale: 1.03,
                duration: 0.5,
                ease: 'power2.out',
                overwrite: 'auto'
            });
            
            // Move glow follow to cursor position
            gsap.to(glow, {
                x: x,
                y: y,
                opacity: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                y: 0,
                duration: 0.7,
                ease: 'elastic.out(1, 0.5)',
                overwrite: 'auto'
            });
            
            gsap.to(glow, {
                opacity: 0,
                duration: 0.4,
                ease: 'power2.out'
            });
        });
    });
    
    // --- MAGNETIC HOVER for buttons ---
    const magneticTargets = document.querySelectorAll('.btn-primary, .btn-secondary, .social-btn, .showcase-arrow');
    
    magneticTargets.forEach(btn => {
        const strength = btn.classList.contains('showcase-arrow') ? 0.4 : 0.3;
        
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(btn, {
                x: x * strength,
                y: y * strength,
                duration: 0.4,
                ease: 'power2.out',
                overwrite: 'auto'
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.6,
                ease: 'elastic.out(1, 0.4)',
                overwrite: 'auto'
            });
        });
    });
    
    // --- SIDEBAR NAV TABS: subtle magnetic pull ---
    const panelTabs = document.querySelectorAll('.panel-tab');
    panelTabs.forEach(tab => {
        tab.addEventListener('mousemove', (e) => {
            const rect = tab.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            
            gsap.to(tab, {
                x: x * 0.15,
                duration: 0.3,
                ease: 'power2.out',
                overwrite: 'auto'
            });
        });
        
        tab.addEventListener('mouseleave', () => {
            gsap.to(tab, {
                x: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.5)',
                overwrite: 'auto'
            });
        });
    });
}

/* ============ PRODUCT SHOWCASE CAROUSEL ============ */
function initProductShowcase() {
    const showcase = document.querySelector('.products-showcase');
    if (!showcase) return;
    
    const track = showcase.querySelector('.products-grid-new');
    const cards = showcase.querySelectorAll('.product-card-new');
    const leftArrow = showcase.querySelector('.arrow-left');
    const rightArrow = showcase.querySelector('.arrow-right');
    const dots = showcase.querySelectorAll('.showcase-dot');
    const infoPanel = showcase.querySelector('.showcase-info-panel');
    const sliderTrack = showcase.querySelector('.products-slider-track');
    
    if (!track || cards.length === 0) return;
    
    let currentIndex = 0;
    const totalCards = cards.length;
    let isAnimating = false;
    
    // === CREATE PORTAL ELEMENTS ===
    const beam = document.createElement('div');
    beam.className = 'showcase-portal-beam';
    sliderTrack.appendChild(beam);
    
    const particleContainer = document.createElement('div');
    particleContainer.className = 'showcase-portal-particles';
    sliderTrack.appendChild(particleContainer);
    
    // Spawn portal particles
    for (let i = 0; i < 14; i++) {
        const p = document.createElement('div');
        p.className = 'portal-particle';
        p.style.left = (15 + Math.random() * 70) + '%';
        p.style.animationDelay = (Math.random() * 3) + 's';
        p.style.animationDuration = (2.5 + Math.random() * 2) + 's';
        const size = (2 + Math.random() * 3);
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        particleContainer.appendChild(p);
    }
    
    // Product descriptions
    const productDescriptions = [
        'Our flagship external tool packed with Aimbot Suite, ESP & Chams, Sniper Scope, and Streamer Mode. The ultimate gaming companion.',
        'Advanced internal tool with Silent Aim, Teleport, Speed Hack, Unlimited Ammo, No Recoil, and Full ESP. Maximum power unleashed.',
        'Premium code collection including Aimbot x64/x86, Sniper Location, Speed Hack, Fly Run, and all Chams types. Incredible value.',
        'RESTful API services for Player Info, Friend Request, JWT Token bypass, and more. Built for developers who need power.'
    ];
    
    const productPrices = [
        { label: 'Starting from', amount: '$9.99' },
        { label: 'Starting from', amount: '$1.00' },
        { label: 'One-time', amount: '$4.99' },
        { label: 'Per endpoint', amount: '$1.00' }
    ];
    
    // Card accent colors
    const cardColors = [
        { accent: 'rgba(168, 85, 247, 0.35)', accentBright: '#a855f7', dim: 'rgba(168, 85, 247, 0.12)', glow: 'rgba(168, 85, 247, 0.2)', glowMid: 'rgba(168, 85, 247, 0.08)' },
        { accent: 'rgba(6, 182, 212, 0.35)', accentBright: '#06b6d4', dim: 'rgba(6, 182, 212, 0.12)', glow: 'rgba(6, 182, 212, 0.2)', glowMid: 'rgba(6, 182, 212, 0.08)' },
        { accent: 'rgba(244, 114, 182, 0.35)', accentBright: '#f472b6', dim: 'rgba(244, 114, 182, 0.12)', glow: 'rgba(244, 114, 182, 0.2)', glowMid: 'rgba(244, 114, 182, 0.08)' },
        { accent: 'rgba(52, 211, 153, 0.35)', accentBright: '#34d399', dim: 'rgba(52, 211, 153, 0.12)', glow: 'rgba(52, 211, 153, 0.2)', glowMid: 'rgba(52, 211, 153, 0.08)' }
    ];
    
    // ====== GSAP-POWERED SLIDE ANIMATION ======
    function animateCardTransition(fromIndex, toIndex, direction) {
        if (fromIndex === toIndex) return;
        isAnimating = true;
        
        const outCard = cards[fromIndex];
        const inCard = cards[toIndex];
        const outInner = outCard ? outCard.querySelector('.card-inner') : null;
        const inInner = inCard ? inCard.querySelector('.card-inner') : null;
        const slideOut = direction === 'right' ? -40 : 40;
        const slideIn = direction === 'right' ? 40 : -40;
        
        // Kill any running tweens on these elements
        if (outInner) gsap.killTweensOf(outInner);
        if (inInner) gsap.killTweensOf(inInner);
        
        // Show incoming wrapper
        inCard.classList.add('showcase-active');
        // Set incoming card-inner to invisible before animating
        if (inInner) gsap.set(inInner, { opacity: 0, x: slideIn, scale: 0.95 });
        
        // --- EXIT: fast smooth slide-out + fade ---
        if (outInner) {
            gsap.to(outInner, {
                x: slideOut,
                opacity: 0,
                scale: 0.95,
                duration: 0.35,
                ease: 'power2.in',
                overwrite: true,
                onComplete: function() {
                    outCard.classList.remove('showcase-active');
                    gsap.set(outInner, { x: 0, opacity: 0, scale: 1 });
                }
            });
        } else {
            outCard.classList.remove('showcase-active');
        }
        
        // --- ENTER: smooth slide-in + fade, starts right after exit begins ---
        if (inInner) {
            gsap.to(inInner, {
                x: 0,
                opacity: 1,
                scale: 1,
                duration: 0.4,
                delay: 0.2,
                ease: 'power2.out',
                overwrite: true,
                onComplete: function() { isAnimating = false; }
            });
        } else {
            isAnimating = false;
        }
    }
    
    // ====== HOVER TILT EFFECT ON ACTIVE CARD ======
    function initCardHoverTilt() {
        cards.forEach(function(card) {
            const inner = card.querySelector('.card-inner');
            if (!inner) return;
            
            card.addEventListener('mousemove', function(e) {
                if (!card.classList.contains('showcase-active')) return;
                const rect = inner.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -4; // max 4deg
                const rotateY = ((x - centerX) / centerX) * 4;  // max 4deg
                
                if (typeof gsap !== 'undefined') {
                    gsap.to(inner, {
                        rotateX: rotateX,
                        rotateY: rotateY,
                        duration: 0.4,
                        ease: 'power2.out',
                        transformPerspective: 800
                    });
                }
            });
            
            card.addEventListener('mouseleave', function() {
                if (!card.classList.contains('showcase-active')) return;
                if (typeof gsap !== 'undefined') {
                    gsap.to(inner, {
                        rotateX: 0,
                        rotateY: 0,
                        y: 0,
                        scale: 1,
                        duration: 0.6,
                        ease: 'power3.out',
                        transformPerspective: 800
                    });
                }
            });
        });
    }
    initCardHoverTilt();
    
    // ====== UPDATE COLORS & INFO ======
    function updateShowcaseInfo(index) {
        // Update dots
        dots.forEach(function(dot, i) {
            dot.classList.toggle('active', i === index);
        });
        
        // Update color theme
        const colors = cardColors[index] || cardColors[0];
        if (sliderTrack) {
            sliderTrack.style.setProperty('--showcase-glow', colors.glow);
            sliderTrack.style.setProperty('--showcase-glow-mid', colors.glowMid);
        }
        const stage = showcase.querySelector('.showcase-stage');
        if (stage) {
            stage.style.setProperty('--showcase-accent', colors.accent);
            stage.style.setProperty('--showcase-accent-bright', colors.accentBright);
            stage.style.setProperty('--showcase-accent-dim', colors.dim);
        }
        showcase.style.setProperty('--showcase-accent-bright', colors.accentBright);
        showcase.style.setProperty('--showcase-accent', colors.accent);
        showcase.style.setProperty('--showcase-accent-dim', colors.dim);
        
        // Update portal particle colors
        particleContainer.querySelectorAll('.portal-particle').forEach(function(p) {
            p.style.background = colors.glow;
            p.style.boxShadow = '0 0 8px ' + colors.glow;
        });
        
        // Update info panel with smooth stagger
        if (infoPanel) {
            const nameEl = infoPanel.querySelector('.showcase-product-name');
            const typeEl = infoPanel.querySelector('.showcase-product-type');
            const descEl = infoPanel.querySelector('.showcase-product-desc');
            const priceEl = infoPanel.querySelector('.showcase-product-price');
            const els = [nameEl, typeEl, descEl, priceEl];
            
            // Fade out
            els.forEach(function(el) { if (el) el.classList.remove('visible'); });
            
            setTimeout(function() {
                const card = cards[index];
                const title = card.querySelector('.card-title');
                const type = card.querySelector('.card-type');
                
                if (nameEl) nameEl.textContent = title ? title.textContent : '';
                if (typeEl) typeEl.textContent = type ? type.textContent : '';
                if (descEl) descEl.textContent = productDescriptions[index] || '';
                if (priceEl) {
                    const p = productPrices[index];
                    priceEl.innerHTML = '<span class="price-from">' + p.label + '</span><span class="price-amount">' + p.amount + '</span>';
                }
                
                // Staggered fade in
                requestAnimationFrame(function() {
                    els.forEach(function(el) { if (el) el.classList.add('visible'); });
                });
            }, 300);
        }
    }
    
    // ====== GO TO SLIDE ======
    function goToSlide(index, direction) {
        if (isAnimating) return;
        if (index < 0) index = totalCards - 1;
        if (index >= totalCards) index = 0;
        if (index === currentIndex) return;
        
        const prevIndex = currentIndex;
        currentIndex = index;
        
        animateCardTransition(prevIndex, currentIndex, direction || 'right');
        updateShowcaseInfo(currentIndex);
    }
    
    // ====== NAVIGATION ======
    if (leftArrow) {
        leftArrow.addEventListener('click', function() {
            goToSlide(currentIndex - 1, 'left');
        });
    }
    if (rightArrow) {
        rightArrow.addEventListener('click', function() {
            goToSlide(currentIndex + 1, 'right');
        });
    }
    
    // Dot clicks
    dots.forEach(function(dot) {
        dot.addEventListener('click', function() {
            var idx = parseInt(dot.dataset.index);
            if (!isNaN(idx) && idx !== currentIndex) {
                goToSlide(idx, idx > currentIndex ? 'right' : 'left');
            }
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        var section = document.querySelector('#products');
        if (!section) return;
        var rect = section.getBoundingClientRect();
        var inView = rect.top < window.innerHeight && rect.bottom > 0;
        if (!inView) return;
        
        if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1, 'left');
        if (e.key === 'ArrowRight') goToSlide(currentIndex + 1, 'right');
    });
    
    // Touch/swipe support
    var touchStartX = 0;
    track.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    track.addEventListener('touchend', function(e) {
        var diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) goToSlide(currentIndex + 1, 'right');
            else goToSlide(currentIndex - 1, 'left');
        }
    }, { passive: true });
    
    // ====== INITIALIZE FIRST SLIDE (no animation, just show) ======
    cards.forEach(function(c, i) {
        var inner = c.querySelector('.card-inner');
        c.classList.remove('showcase-active');
        if (inner) gsap.set(inner, { opacity: 0, x: 0, scale: 1 });
    });
    cards[0].classList.add('showcase-active');
    var firstInner = cards[0].querySelector('.card-inner');
    if (firstInner) gsap.set(firstInner, { opacity: 1, x: 0, scale: 1 });
    updateShowcaseInfo(0);
}

/* ============ FANTASY EFFECTS ============ */
function initFantasyEffects() {
    // Glitter sparkle on hover for buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .product-btn, .pricing-btn, .card-cta, .discover-btn, .social-btn, .code-copy');
    
    const glitterColors = ['#00f0ff', '#8f00ff', '#ff00a8', '#c084fc', '#e879f9', '#a855f7', '#d946ef'];
    const glitterSymbols = ['✦', '✧', '★', '✴', '❋', '✺', '✶', '⋆'];
    
    buttons.forEach(btn => {
        let hoverInterval = null;
        
        btn.addEventListener('mouseenter', (e) => {
            // Initial burst on enter
            spawnButtonGlitter(btn, 6);
            
            // Continuous sparkle while hovering
            hoverInterval = setInterval(() => {
                spawnButtonGlitter(btn, 2);
            }, 200);
        });
        
        btn.addEventListener('mouseleave', () => {
            if (hoverInterval) {
                clearInterval(hoverInterval);
                hoverInterval = null;
            }
        });
    });
    
    function spawnButtonGlitter(btn, count) {
        const rect = btn.getBoundingClientRect();
        for (let i = 0; i < count; i++) {
            const g = document.createElement('span');
            const color = glitterColors[Math.floor(Math.random() * glitterColors.length)];
            const symbol = glitterSymbols[Math.floor(Math.random() * glitterSymbols.length)];
            const x = rect.left + Math.random() * rect.width;
            const y = rect.top + Math.random() * rect.height;
            const size = 8 + Math.random() * 10;
            g.textContent = symbol;
            g.style.cssText = `
                position: fixed;
                left: ${x}px;
                top: ${y}px;
                color: ${color};
                font-size: ${size}px;
                text-shadow: 0 0 8px ${color}, 0 0 16px ${color};
                pointer-events: none;
                z-index: 99999;
                animation: btnGlitterFloat 0.7s ease-out forwards;
            `;
            document.body.appendChild(g);
            setTimeout(() => g.remove(), 700);
        }
    }
}

/* ============ SMOOTH SCROLL (handled by Lenis) ============ */

/* ============ PAGE TRANSITION ============ */
function initPageTransition() {
    const overlay = document.getElementById('pageTransition');
    if (!overlay) return;
    
    // Only intercept the gateway button (not nav links)
    const gatewayBtn = document.getElementById('openCheatsPage');
    if (gatewayBtn) {
        gatewayBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const href = gatewayBtn.getAttribute('href');
            
            // Tell cheats page to skip its preloader
            sessionStorage.setItem('skipPreloader', '1');
            
            // Smooth fade-in transition
            overlay.classList.add('active');
            
            // Start progress bar animation
            const barFill = overlay.querySelector('.pt-bar-fill');
            if (barFill) {
                barFill.style.transition = 'width 1.4s cubic-bezier(0.22, 1, 0.36, 1)';
                setTimeout(() => { barFill.style.width = '100%'; }, 80);
            }
            
            // Navigate after transition completes
            setTimeout(() => {
                window.location.href = href;
            }, 1500);
        });
    }
    
    // On page load — if returning from cheats, show overlay then smoothly fade out
    if (sessionStorage.getItem('pageTransition')) {
        sessionStorage.removeItem('pageTransition');
        // Show overlay instantly (already visible from previous page)
        overlay.classList.add('no-transition');
        overlay.classList.add('active');
        // Force layout, then enable transition and fade out
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                overlay.classList.remove('no-transition');
                overlay.classList.remove('active');
            });
        });
    }
}

// Initialize page transition after DOM loaded
document.addEventListener('DOMContentLoaded', initPageTransition);

/* ============ TOP CONTROL BUTTONS ============ */
function initTopControls() {
    const loginBtn = document.getElementById('loginBtn');
    const cursorBtn = document.getElementById('cursorBtn');
    
    if (!loginBtn || !cursorBtn) return;
    
    // Load saved cursor preference
    const savedCursor = localStorage.getItem('cursor') || 'custom';
    
    // Apply saved cursor
    if (savedCursor === 'normal') {
        document.body.classList.add('normal-cursor');
        cursorBtn.querySelector('i').classList.replace('fa-mouse-pointer', 'fa-hand-pointer');
    }
    
    // Login Button - Professional Multi-Platform Modal
    loginBtn.addEventListener('click', () => {
        createLoginModal();
    });
    
    // Cursor Toggle Button
    cursorBtn.addEventListener('click', () => {
        const isNormal = document.body.classList.toggle('normal-cursor');
        const icon = cursorBtn.querySelector('i');
        
        if (isNormal) {
            icon.classList.replace('fa-mouse-pointer', 'fa-hand-pointer');
            localStorage.setItem('cursor', 'normal');
        } else {
            icon.classList.replace('fa-hand-pointer', 'fa-mouse-pointer');
            localStorage.setItem('cursor', 'custom');
        }
        
        // Add animation
        if (typeof gsap !== 'undefined') {
            gsap.timeline()
                .to(cursorBtn, { scale: 0.85, duration: 0.1 })
                .to(cursorBtn, { scale: 1.1, duration: 0.2, ease: 'back.out(3)' })
                .to(cursorBtn, { scale: 1, duration: 0.15 });
        }
    });
}

function createLoginModal() {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'login-modal';
    
    modal.innerHTML = `
        <div class="login-container">
            <div class="login-header">
                <h2>Welcome to Script Kittens</h2>
                <p>Access your account or create a new one</p>
                <button class="login-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="login-body">
                <div class="login-tabs">
                    <button class="login-tab active" data-tab="signin">Sign In</button>
                    <button class="login-tab" data-tab="signup">Sign Up</button>
                </div>
                
                <!-- Sign In Tab -->
                <div class="login-content active" data-content="signin">
                    <div class="social-login-grid">
                        <button class="social-btn google" data-provider="google">
                            <i class="fab fa-google"></i>
                            <span>Google</span>
                        </button>
                        <button class="social-btn facebook" data-provider="facebook">
                            <i class="fab fa-facebook-f"></i>
                            <span>Facebook</span>
                        </button>
                        <button class="social-btn github" data-provider="github">
                            <i class="fab fa-github"></i>
                            <span>GitHub</span>
                        </button>
                        <button class="social-btn discord" data-provider="discord">
                            <i class="fab fa-discord"></i>
                            <span>Discord</span>
                        </button>
                        <button class="social-btn twitter" data-provider="twitter">
                            <i class="fab fa-twitter"></i>
                            <span>Twitter</span>
                        </button>
                        <button class="social-btn apple" data-provider="apple">
                            <i class="fab fa-apple"></i>
                            <span>Apple</span>
                        </button>
                    </div>
                    
                    <div class="login-divider">OR</div>
                    
                    <form id="signinForm">
                        <div class="form-group">
                            <label>Email Address</label>
                            <input type="email" class="form-input" placeholder="your@email.com" required>
                        </div>
                        
                        <div class="form-group">
                            <label>Password</label>
                            <input type="password" class="form-input" placeholder="Enter your password" required>
                        </div>
                        
                        <div class="form-options">
                            <label class="form-checkbox">
                                <input type="checkbox">
                                <span>Remember me</span>
                            </label>
                            <a href="#" class="form-link">Forgot password?</a>
                        </div>
                        
                        <button type="submit" class="login-submit">
                            <span>Sign In</span>
                        </button>
                    </form>
                    
                    <div class="login-footer">
                        Don't have an account? <a href="#" class="switch-tab" data-target="signup">Sign up</a>
                    </div>
                </div>
                
                <!-- Sign Up Tab -->
                <div class="login-content" data-content="signup">
                    <div class="social-login-grid">
                        <button class="social-btn google" data-provider="google" data-action="signup">
                            <i class="fab fa-google"></i>
                            <span>Google</span>
                        </button>
                        <button class="social-btn facebook" data-provider="facebook" data-action="signup">
                            <i class="fab fa-facebook-f"></i>
                            <span>Facebook</span>
                        </button>
                        <button class="social-btn github" data-provider="github" data-action="signup">
                            <i class="fab fa-github"></i>
                            <span>GitHub</span>
                        </button>
                        <button class="social-btn discord" data-provider="discord" data-action="signup">
                            <i class="fab fa-discord"></i>
                            <span>Discord</span>
                        </button>
                        <button class="social-btn twitter" data-provider="twitter" data-action="signup">
                            <i class="fab fa-twitter"></i>
                            <span>Twitter</span>
                        </button>
                        <button class="social-btn apple" data-provider="apple" data-action="signup">
                            <i class="fab fa-apple"></i>
                            <span>Apple</span>
                        </button>
                    </div>
                    
                    <div class="login-divider">OR</div>
                    
                    <form id="signupForm">
                        <div class="form-group">
                            <label>Full Name</label>
                            <input type="text" class="form-input" placeholder="John Doe" required>
                        </div>
                        
                        <div class="form-group">
                            <label>Email Address</label>
                            <input type="email" class="form-input" placeholder="your@email.com" required>
                        </div>
                        
                        <div class="form-group">
                            <label>Password</label>
                            <input type="password" class="form-input" placeholder="Create a password" required>
                        </div>
                        
                        <button type="submit" class="login-submit">
                            <span>Create Account</span>
                        </button>
                    </form>
                    
                    <div class="login-footer">
                        Already have an account? <a href="#" class="switch-tab" data-target="signin">Sign in</a>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Tab switching
    const tabs = modal.querySelectorAll('.login-tab');
    const contents = modal.querySelectorAll('.login-content');
    const switchLinks = modal.querySelectorAll('.switch-tab');
    
    function switchTab(targetTab) {
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        
        const tab = modal.querySelector(`[data-tab="${targetTab}"]`);
        const content = modal.querySelector(`[data-content="${targetTab}"]`);
        
        if (tab && content) {
            tab.classList.add('active');
            content.classList.add('active');
        }
    }
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            switchTab(tab.dataset.tab);
        });
    });
    
    switchLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            switchTab(link.dataset.target);
        });
    });
    
    // Social login buttons
    const socialBtns = modal.querySelectorAll('.social-btn');
    socialBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const provider = btn.dataset.provider;
            const action = btn.dataset.action || 'signin';
            handleSocialLogin(provider, action);
        });
    });
    
    // Sign in form submission
    const signinForm = modal.querySelector('#signinForm');
    if (signinForm) {
        signinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleEmailLogin(signinForm, 'signin');
        });
    }
    
    // Sign up form submission
    const signupForm = modal.querySelector('#signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleEmailLogin(signupForm, 'signup');
        });
    }
    
    // Close modal
    const closeBtn = modal.querySelector('.login-close');
    closeBtn.addEventListener('click', () => closeModal(modal));
    
    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
    
    // Close on ESC key
    const escHandler = (e) => {
        if (e.key === 'Escape') {
            closeModal(modal);
            document.removeEventListener('keydown', escHandler);
        }
    };
    document.addEventListener('keydown', escHandler);
}

function closeModal(modal) {
    modal.classList.add('closing');
    setTimeout(() => modal.remove(), 300);
}

function handleSocialLogin(provider, action = 'signin') {
    // Create ultra-premium glassy notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: rgba(10, 8, 20, 0.85);
        backdrop-filter: blur(30px) saturate(180%);
        -webkit-backdrop-filter: blur(30px) saturate(180%);
        padding: 20px 24px;
        border-radius: 16px;
        border: 1px solid rgba(168, 85, 247, 0.2);
        color: white;
        font-family: 'Outfit', sans-serif;
        font-size: 14px;
        font-weight: 600;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 1px rgba(255, 255, 255, 0.1) inset;
        z-index: 10001;
        animation: notificationSlideIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        display: flex;
        align-items: center;
        gap: 14px;
        min-width: 300px;
        max-width: 380px;
    `;
    
    const providerNames = {
        google: 'Google',
        facebook: 'Facebook',
        github: 'GitHub',
        discord: 'Discord',
        twitter: 'Twitter',
        apple: 'Apple'
    };
    
    const actionText = action === 'signup' ? 'Sign up' : 'Sign in';
    
    notification.innerHTML = `
        <div style="
            width: 42px;
            height: 42px;
            background: rgba(168, 85, 247, 0.15);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        ">
            <i class="fas fa-info-circle" style="font-size: 20px; color: #a855f7;"></i>
        </div>
        <div style="flex: 1;">
            <div style="font-weight: 700; font-size: 14px; margin-bottom: 3px; color: white;">Coming Soon!</div>
            <div style="font-size: 12px; color: rgba(255, 255, 255, 0.7); font-weight: 500;">${providerNames[provider]} ${actionText} will be available soon</div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'notificationSlideOut 0.4s cubic-bezier(0.6, 0, 0.8, 0.4)';
        setTimeout(() => notification.remove(), 400);
    }, 3500);
}

function handleEmailLogin(form, action = 'signin') {
    const email = form.querySelector('input[type="email"]').value;
    
    // Create ultra-premium success notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: rgba(10, 8, 20, 0.85);
        backdrop-filter: blur(30px) saturate(180%);
        -webkit-backdrop-filter: blur(30px) saturate(180%);
        padding: 20px 24px;
        border-radius: 16px;
        border: 1px solid rgba(0, 255, 136, 0.2);
        color: white;
        font-family: 'Outfit', sans-serif;
        font-size: 14px;
        font-weight: 600;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 1px rgba(0, 255, 136, 0.2) inset;
        z-index: 10001;
        animation: notificationSlideIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        display: flex;
        align-items: center;
        gap: 14px;
        min-width: 300px;
        max-width: 380px;
    `;
    
    const actionText = action === 'signup' ? 'Sign up' : 'Sign in';
    
    notification.innerHTML = `
        <div style="
            width: 42px;
            height: 42px;
            background: rgba(0, 255, 136, 0.15);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        ">
            <i class="fas fa-check-circle" style="font-size: 20px; color: #00ff88;"></i>
        </div>
        <div style="flex: 1;">
            <div style="font-weight: 700; font-size: 14px; margin-bottom: 3px; color: white;">Almost There!</div>
            <div style="font-size: 12px; color: rgba(255, 255, 255, 0.7); font-weight: 500;">Email ${actionText} coming soon. We'll notify ${email}</div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'notificationSlideOut 0.4s cubic-bezier(0.6, 0, 0.8, 0.4)';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

// Add notification animations
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes notificationSlideIn {
        from {
            opacity: 0;
            transform: translateX(120px) scale(0.9);
            filter: blur(10px);
        }
        to {
            opacity: 1;
            transform: translateX(0) scale(1);
            filter: blur(0);
        }
    }
    
    @keyframes notificationSlideOut {
        from {
            opacity: 1;
            transform: translateX(0) scale(1);
            filter: blur(0);
        }
        to {
            opacity: 0;
            transform: translateX(120px) scale(0.9);
            filter: blur(10px);
        }
    }
`;
document.head.appendChild(notificationStyles);

console.log('%c🐱 Script Kittens v3.0', 'color: #8f00ff; font-size: 24px; font-weight: bold;');
console.log('%cCreated by Furqan | Ultimate Edition', 'color: #00f0ff; font-size: 14px;');


/* ============ USER PROFILE SYSTEM ============ */
function initUserProfile() {
    const profileBtn = document.getElementById('profileBtn');
    const dropdown = document.getElementById('userDropdown');
    const closeBtn = dropdown?.querySelector('.user-dropdown-close');
    
    if (!profileBtn || !dropdown) return;
    
    // Load profile data from localStorage
    loadProfileDataFromStorage();
    
    // Toggle dropdown
    profileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('active');
        
        // Hide floating animations when dropdown is open
        const floatingGifs = document.querySelector('.floating-anime-gifs');
        const fantasyOrbs = document.querySelector('.fantasy-orbs');
        if (dropdown.classList.contains('active')) {
            if (floatingGifs) floatingGifs.style.opacity = '0';
            if (fantasyOrbs) fantasyOrbs.style.opacity = '0';
        } else {
            if (floatingGifs) floatingGifs.style.opacity = '1';
            if (fantasyOrbs) fantasyOrbs.style.opacity = '1';
        }
    });
    
    // Close button
    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.remove('active');
            
            // Show floating animations when dropdown closes
            const floatingGifs = document.querySelector('.floating-anime-gifs');
            const fantasyOrbs = document.querySelector('.fantasy-orbs');
            if (floatingGifs) floatingGifs.style.opacity = '1';
            if (fantasyOrbs) fantasyOrbs.style.opacity = '1';
        });
    }
    
    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target) && !profileBtn.contains(e.target)) {
            dropdown.classList.remove('active');
            
            // Show floating animations when dropdown closes
            const floatingGifs = document.querySelector('.floating-anime-gifs');
            const fantasyOrbs = document.querySelector('.fantasy-orbs');
            if (floatingGifs) floatingGifs.style.opacity = '1';
            if (fantasyOrbs) fantasyOrbs.style.opacity = '1';
        }
    });
    
    // Prevent dropdown from closing when clicking inside
    dropdown.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && dropdown.classList.contains('active')) {
            dropdown.classList.remove('active');
            
            // Show floating animations when dropdown closes
            const floatingGifs = document.querySelector('.floating-anime-gifs');
            const fantasyOrbs = document.querySelector('.fantasy-orbs');
            if (floatingGifs) floatingGifs.style.opacity = '1';
            if (fantasyOrbs) fantasyOrbs.style.opacity = '1';
        }
    });
    
    // Add click handlers for menu items
    const menuItems = dropdown.querySelectorAll('.user-dropdown-item');
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const text = item.querySelector('span').textContent.trim();
            console.log('Menu item clicked:', text);
            
            // Handle different menu items
            if (text === 'Sign Out') {
                if (confirm('Are you sure you want to sign out?')) {
                    console.log('User signed out');
                    dropdown.classList.remove('active');
                    
                    // Show floating animations
                    const floatingGifs = document.querySelector('.floating-anime-gifs');
                    const fantasyOrbs = document.querySelector('.fantasy-orbs');
                    if (floatingGifs) floatingGifs.style.opacity = '1';
                    if (fantasyOrbs) fantasyOrbs.style.opacity = '1';
                    
                    // Redirect to login or home
                    setTimeout(() => {
                        window.location.href = 'index.html';
                    }, 500);
                }
            } else if (text === 'Profile') {
                // Navigate to profile page
                window.location.href = 'profile.html';
            } else if (text === 'Statistics') {
                alert('Statistics page coming soon!');
                dropdown.classList.remove('active');
            } else if (text === 'Achievements') {
                alert('Achievements page coming soon!');
                dropdown.classList.remove('active');
            } else if (text === 'Favorites') {
                alert('Favorites page coming soon!');
                dropdown.classList.remove('active');
            } else if (text === 'Settings') {
                window.location.href = 'profile.html';
            } else if (text === 'Appearance') {
                window.location.href = 'profile.html';
            } else if (text === 'Notifications') {
                alert('Notifications: You have 0 new notifications');
                dropdown.classList.remove('active');
            } else if (text === 'Privacy') {
                window.location.href = 'profile.html';
            } else if (text === 'Help & Support') {
                alert('Need help? Contact us at support@example.com');
                dropdown.classList.remove('active');
            } else if (text === 'Keyboard Shortcuts') {
                alert('Keyboard Shortcuts:\n\nESC - Close dropdown\nCTRL+P - Open profile\nCTRL+S - Settings');
                dropdown.classList.remove('active');
            } else {
                // Handle other menu items
                dropdown.classList.remove('active');
                
                // Show floating animations
                const floatingGifs = document.querySelector('.floating-anime-gifs');
                const fantasyOrbs = document.querySelector('.fantasy-orbs');
                if (floatingGifs) floatingGifs.style.opacity = '1';
                if (fantasyOrbs) fantasyOrbs.style.opacity = '1';
            }
        });
    });
    
    // Handle Set Status button
    const statusItem = dropdown.querySelector('.status-item');
    if (statusItem) {
        statusItem.addEventListener('click', (e) => {
            e.stopPropagation();
            const newStatus = prompt('Set your status:', 'Available');
            if (newStatus && newStatus.trim() !== '') {
                alert(`Status updated to: ${newStatus}`);
            }
        });
    }
}

/* ============ LOAD PROFILE DATA FROM LOCALSTORAGE ============ */
function loadProfileDataFromStorage() {
    // Get data saved by profile.html
    const displayName = localStorage.getItem('userDisplayName');
    const username = localStorage.getItem('userUsername');
    const avatar = localStorage.getItem('userAvatar');
    const status = localStorage.getItem('userStatus');
    
    // Update dropdown header
    const dropdownName = document.querySelector('.user-dropdown-name');
    const dropdownUsername = document.querySelector('.user-dropdown-username');
    const dropdownAvatar = document.querySelector('.user-dropdown-avatar img');
    const profileBtnImg = document.querySelector('#profileBtn img');
    const statusIcon = document.querySelector('.status-icon');
    
    if (displayName && dropdownName) {
        dropdownName.textContent = displayName;
    }
    
    if (username && dropdownUsername) {
        dropdownUsername.textContent = `@${username}`;
    }
    
    if (avatar) {
        if (dropdownAvatar) {
            dropdownAvatar.src = avatar;
        }
        if (profileBtnImg) {
            profileBtnImg.src = avatar;
        }
    }
    
    if (status && statusIcon) {
        // Update status color based on status
        const statusColors = {
            'Available': '#10b981',
            'Busy': '#ef4444',
            'Away': '#f59e0b',
            'Do Not Disturb': '#dc2626',
            'Invisible': '#6b7280'
        };
        statusIcon.style.color = statusColors[status] || '#10b981';
        
        // Update status indicator
        const statusIndicator = document.querySelector('.user-status-indicator');
        if (statusIndicator) {
            statusIndicator.className = 'user-status-indicator';
            if (status === 'Available') statusIndicator.classList.add('online');
            else if (status === 'Busy') statusIndicator.classList.add('busy');
            else if (status === 'Away') statusIndicator.classList.add('away');
            else if (status === 'Do Not Disturb') statusIndicator.classList.add('dnd');
            else if (status === 'Invisible') statusIndicator.classList.add('offline');
        }
    }
}
