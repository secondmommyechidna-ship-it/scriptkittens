// ============================================
// LEGENDARY PROFILE PAGE - FULL FUNCTIONALITY
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize all systems
    initCursor();
    initParticles();
    initStats();
    loadProfileData();
    initTabNavigation();
    initFormHandlers();
    initToggleSwitches();
    initStatusSelector();
    initFileUpload();
    initNotifications();
    
    // ============ CUSTOM CURSOR ============
    function initCursor() {
        const cursorDot = document.querySelector('.cursor-dot');
        const cursorOutline = document.querySelector('.cursor-outline');
        
        let mouseX = 0, mouseY = 0;
        let dotX = 0, dotY = 0;
        let outlineX = 0, outlineY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        function animateCursor() {
            dotX += (mouseX - dotX) * 0.6;
            dotY += (mouseY - dotY) * 0.6;
            outlineX += (mouseX - outlineX) * 0.18;
            outlineY += (mouseY - outlineY) * 0.18;
            
            cursorDot.style.left = dotX + 'px';
            cursorDot.style.top = dotY + 'px';
            cursorOutline.style.left = outlineX + 'px';
            cursorOutline.style.top = outlineY + 'px';
            
            requestAnimationFrame(animateCursor);
        }
        
        animateCursor();
        
        // Hover effects
        const hoverElements = document.querySelectorAll('button, a, input, textarea, .toggle-switch, .nav-item');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorDot.style.transform = 'translate(-50%, -50%) scale(1.8)';
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.6)';
                cursorOutline.style.borderColor = 'rgba(139, 92, 246, 1)';
                cursorOutline.style.borderWidth = '3px';
            });
            
            el.addEventListener('mouseleave', () => {
                cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorOutline.style.borderColor = 'rgba(139, 92, 246, 0.6)';
                cursorOutline.style.borderWidth = '2px';
            });
        });
    }
    
    // ============ PARTICLES CANVAS ============
    function initParticles() {
        const canvas = document.getElementById('particles-canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const particles = [];
        const particleCount = 80;
        
        class Particle {
            constructor() {
                this.reset();
            }
            
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 4 + 1;
                this.speedX = Math.random() * 0.8 - 0.4;
                this.speedY = Math.random() * 0.8 - 0.4;
                this.opacity = Math.random() * 0.6 + 0.2;
                this.color = Math.random() > 0.5 ? '139, 92, 246' : '6, 182, 212';
            }
            
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
                if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
            }
            
            draw() {
                ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                
                // Glow effect
                ctx.shadowBlur = 15;
                ctx.shadowColor = `rgba(${this.color}, ${this.opacity})`;
            }
        }
        
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
        
        function connectParticles() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 150) {
                        ctx.strokeStyle = `rgba(139, 92, 246, ${0.2 * (1 - distance / 150)})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        }
        
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            
            connectParticles();
            
            requestAnimationFrame(animate);
        }
        
        animate();
        
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }
    
    // ============ ANIMATED STATS ============
    function initStats() {
        const statValues = document.querySelectorAll('.stat-value');
        
        statValues.forEach(stat => {
            const target = parseInt(stat.dataset.target);
            const duration = 2500;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateStat = () => {
                current += increment;
                if (current < target) {
                    stat.textContent = Math.floor(current);
                    requestAnimationFrame(updateStat);
                } else {
                    stat.textContent = target;
                }
            };
            
            setTimeout(updateStat, 800);
        });
    }
    
    // ============ TAB NAVIGATION ============
    function initTabNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        const tabContents = document.querySelectorAll('.tab-content');
        
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const tabName = item.dataset.tab;
                
                navItems.forEach(nav => nav.classList.remove('active'));
                tabContents.forEach(tab => tab.classList.remove('active'));
                
                item.classList.add('active');
                document.getElementById(`${tabName}-tab`).classList.add('active');
            });
        });
    }
    
    // ============ PROFILE DATA MANAGEMENT ============
    function getProfileData() {
        const defaultData = {
            displayName: 'Furqan',
            username: 'furqan_dev',
            email: 'furqan@example.com',
            bio: 'Founder & Developer | Building amazing experiences with cutting-edge technology',
            location: 'San Francisco, CA',
            website: 'https://furqan.dev',
            avatar: 'https://files.catbox.moe/f7mmfi.jpg',
            status: 'Available'
        };
        
        const saved = localStorage.getItem('profileData');
        return saved ? JSON.parse(saved) : defaultData;
    }
    
    function saveProfileData(data) {
        localStorage.setItem('profileData', JSON.stringify(data));
        // Sync with index.html
        syncWithIndexPage(data);
    }
    
    function syncWithIndexPage(data) {
        // Save data that index.html will read
        localStorage.setItem('userDisplayName', data.displayName);
        localStorage.setItem('userUsername', data.username);
        localStorage.setItem('userAvatar', data.avatar);
        localStorage.setItem('userStatus', data.status);
    }
    
    function loadProfileData() {
        const data = getProfileData();
        
        document.getElementById('displayName').value = data.displayName;
        document.getElementById('username').value = data.username;
        document.getElementById('email').value = data.email;
        document.getElementById('bio').value = data.bio;
        document.getElementById('location').value = data.location;
        document.getElementById('website').value = data.website;
        
        document.getElementById('profileNameDisplay').textContent = data.displayName;
        document.getElementById('profileUsernameDisplay').textContent = `@${data.username}`;
        document.getElementById('currentStatus').textContent = data.status;
        
        if (data.avatar) {
            document.getElementById('profileAvatar').src = data.avatar;
        }
        
        // Update status dot color
        updateStatusColor(data.status);
    }
    
    function updateStatusColor(status) {
        const statusDot = document.querySelector('.status-dot');
        const colors = {
            'Available': '#10b981',
            'Busy': '#ef4444',
            'Away': '#f59e0b',
            'Do Not Disturb': '#dc2626',
            'Invisible': '#6b7280'
        };
        statusDot.style.color = colors[status] || '#10b981';
    }
    
    // ============ FILE UPLOAD ============
    function initFileUpload() {
        const avatarFileInput = document.getElementById('avatarFileInput');
        const editAvatarBtn = document.getElementById('editAvatarBtn');
        const profileAvatar = document.getElementById('profileAvatar');
        
        editAvatarBtn.addEventListener('click', () => {
            avatarFileInput.click();
        });
        
        avatarFileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                if (file.size > 5 * 1024 * 1024) {
                    showNotification('Image size must be less than 5MB!', 'error');
                    return;
                }
                
                if (!file.type.startsWith('image/')) {
                    showNotification('Please select an image file!', 'error');
                    return;
                }
                
                const reader = new FileReader();
                reader.onload = (event) => {
                    const imageData = event.target.result;
                    profileAvatar.src = imageData;
                    
                    const data = getProfileData();
                    data.avatar = imageData;
                    saveProfileData(data);
                    
                    showNotification('Avatar updated successfully!', 'success');
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // ============ STATUS SELECTOR ============
    function initStatusSelector() {
        const statusSelector = document.getElementById('statusSelector');
        const statusDropdown = document.getElementById('statusDropdown');
        const statusOptions = document.querySelectorAll('.status-option');
        
        statusSelector.addEventListener('click', (e) => {
            e.stopPropagation();
            statusDropdown.classList.toggle('active');
        });
        
        statusOptions.forEach(option => {
            option.addEventListener('click', () => {
                const newStatus = option.dataset.status;
                document.getElementById('currentStatus').textContent = newStatus;
                updateStatusColor(newStatus);
                
                const data = getProfileData();
                data.status = newStatus;
                saveProfileData(data);
                
                statusDropdown.classList.remove('active');
                showNotification(`Status changed to: ${newStatus}`, 'success');
            });
        });
        
        document.addEventListener('click', () => {
            statusDropdown.classList.remove('active');
        });
    }
    
    // ============ FORM HANDLERS ============
    function initFormHandlers() {
        // Banner Edit
        document.getElementById('editBannerBtn').addEventListener('click', () => {
            showNotification('Banner customization coming soon!', 'info');
        });
        
        // Save General
        document.getElementById('saveGeneralBtn').addEventListener('click', () => {
            const displayName = document.getElementById('displayName').value.trim();
            const username = document.getElementById('username').value.trim();
            const email = document.getElementById('email').value.trim();
            const bio = document.getElementById('bio').value.trim();
            const location = document.getElementById('location').value.trim();
            const website = document.getElementById('website').value.trim();
            
            if (!displayName || !username || !email) {
                showNotification('Please fill in all required fields!', 'error');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address!', 'error');
                return;
            }
            
            const data = getProfileData();
            data.displayName = displayName;
            data.username = username;
            data.email = email;
            data.bio = bio;
            data.location = location;
            data.website = website;
            saveProfileData(data);
            
            document.getElementById('profileNameDisplay').textContent = displayName;
            document.getElementById('profileUsernameDisplay').textContent = `@${username}`;
            
            showNotification('Profile updated successfully!', 'success');
        });
        
        // Cancel General
        document.getElementById('cancelGeneralBtn').addEventListener('click', () => {
            loadProfileData();
            showNotification('Changes cancelled', 'info');
        });
        
        // Update Password
        document.getElementById('updatePasswordBtn').addEventListener('click', () => {
            const current = document.getElementById('currentPassword').value;
            const newPass = document.getElementById('newPassword').value;
            const confirm = document.getElementById('confirmPassword').value;
            
            if (!current || !newPass || !confirm) {
                showNotification('Please fill in all password fields!', 'error');
                return;
            }
            
            if (newPass !== confirm) {
                showNotification('New passwords do not match!', 'error');
                return;
            }
            
            if (newPass.length < 8) {
                showNotification('Password must be at least 8 characters!', 'error');
                return;
            }
            
            localStorage.setItem('userPassword', newPass);
            
            document.getElementById('currentPassword').value = '';
            document.getElementById('newPassword').value = '';
            document.getElementById('confirmPassword').value = '';
            
            showNotification('Password updated successfully!', 'success');
        });
        
        // Password Strength
        document.getElementById('newPassword').addEventListener('input', (e) => {
            const password = e.target.value;
            const strengthBar = document.querySelector('.strength-bar');
            const strengthText = document.querySelector('.strength-text');
            let strength = 0;
            
            if (password.length >= 8) strength += 25;
            if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength += 25;
            if (password.match(/[0-9]/)) strength += 25;
            if (password.match(/[^a-zA-Z0-9]/)) strength += 25;
            
            strengthBar.style.width = strength + '%';
            
            if (strength < 50) {
                strengthBar.style.background = 'linear-gradient(90deg, #ef4444, #dc2626)';
                strengthText.textContent = 'Weak';
            } else if (strength < 75) {
                strengthBar.style.background = 'linear-gradient(90deg, #f59e0b, #d97706)';
                strengthText.textContent = 'Medium';
            } else {
                strengthBar.style.background = 'linear-gradient(90deg, #10b981, #059669)';
                strengthText.textContent = 'Strong';
            }
        });
        
        // Delete Account
        document.getElementById('deleteAccountBtn').addEventListener('click', () => {
            if (confirm('⚠️ WARNING: This will permanently delete your account!\n\nAre you absolutely sure?')) {
                const confirmation = prompt('Type "DELETE" in capital letters to confirm:');
                if (confirmation === 'DELETE') {
                    localStorage.clear();
                    showNotification('Account deleted. Redirecting...', 'error');
                    setTimeout(() => window.location.href = 'index.html', 2000);
                } else {
                    showNotification('Account deletion cancelled', 'info');
                }
            }
        });
        
        // Update Security
        document.getElementById('updateSecurityBtn').addEventListener('click', () => {
            showNotification('Security settings updated!', 'success');
        });
    }
    
    // ============ TOGGLE SWITCHES ============
    function initToggleSwitches() {
        const toggles = document.querySelectorAll('.toggle-switch input');
        
        toggles.forEach(toggle => {
            const setting = toggle.dataset.setting;
            const saved = localStorage.getItem(`setting_${setting}`);
            if (saved !== null) {
                toggle.checked = saved === 'true';
            }
            
            toggle.addEventListener('change', () => {
                localStorage.setItem(`setting_${setting}`, toggle.checked);
                const settingName = toggle.closest('.toggle-item').querySelector('h4').textContent;
                const status = toggle.checked ? 'enabled' : 'disabled';
                showNotification(`${settingName} ${status}`, 'success');
            });
        });
    }
    
    // ============ NOTIFICATION SYSTEM ============
    function initNotifications() {
        const style = document.createElement('style');
        style.textContent = `
            .notification {
                position: fixed;
                top: 110px;
                right: 40px;
                display: flex;
                align-items: center;
                gap: 16px;
                padding: 20px 30px;
                background: 
                    linear-gradient(135deg, rgba(10, 10, 10, 0.98), rgba(20, 20, 20, 0.95)),
                    radial-gradient(circle at top right, rgba(139, 92, 246, 0.2), transparent);
                border: 2px solid rgba(139, 92, 246, 0.6);
                border-radius: 16px;
                color: #ffffff;
                font-family: 'Inter', sans-serif;
                font-size: 15px;
                font-weight: 700;
                box-shadow: 
                    0 25px 60px rgba(0, 0, 0, 0.95),
                    0 0 50px rgba(139, 92, 246, 0.5);
                backdrop-filter: blur(25px);
                z-index: 100000;
                opacity: 0;
                transform: translateX(500px);
                transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            }
            
            .notification.show {
                opacity: 1;
                transform: translateX(0);
            }
            
            .notification i {
                font-size: 24px;
            }
            
            .notification-success {
                border-color: rgba(16, 185, 129, 0.8);
                box-shadow: 
                    0 25px 60px rgba(0, 0, 0, 0.95),
                    0 0 50px rgba(16, 185, 129, 0.6);
            }
            
            .notification-success i {
                color: #10b981;
                filter: drop-shadow(0 0 20px rgba(16, 185, 129, 1));
                animation: successPulse 1s ease-in-out infinite;
            }
            
            @keyframes successPulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.2); }
            }
            
            .notification-error {
                border-color: rgba(239, 68, 68, 0.8);
                box-shadow: 
                    0 25px 60px rgba(0, 0, 0, 0.95),
                    0 0 50px rgba(239, 68, 68, 0.6);
            }
            
            .notification-error i {
                color: #ef4444;
                filter: drop-shadow(0 0 20px rgba(239, 68, 68, 1));
                animation: errorShake 0.5s ease-in-out;
            }
            
            @keyframes errorShake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px); }
                75% { transform: translateX(5px); }
            }
            
            .notification-info {
                border-color: rgba(59, 130, 246, 0.8);
                box-shadow: 
                    0 25px 60px rgba(0, 0, 0, 0.95),
                    0 0 50px rgba(59, 130, 246, 0.6);
            }
            
            .notification-info i {
                color: #3b82f6;
                filter: drop-shadow(0 0 20px rgba(59, 130, 246, 1));
            }
        `;
        document.head.appendChild(style);
    }
    
    function showNotification(message, type = 'info') {
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icon = 
            type === 'success' ? 'fa-check-circle' :
            type === 'error' ? 'fa-exclamation-circle' :
            'fa-info-circle';
        
        notification.innerHTML = `
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => notification.classList.add('show'), 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 500);
        }, 3500);
    }
    
    window.showNotification = showNotification;
});
