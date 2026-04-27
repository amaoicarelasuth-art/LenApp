const DB_KEY = 'lenapp_db_v2';

const defaultDB = {
    user: {
        name: 'Alex',
        status: 'active', // active, at_risk, disengaged
        points: 450,
        tier: 'Gold', // Bronze, Silver, Gold
        nextInjectionDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000).toISOString(),
        adherenceRate: 98,
        riskProfile: { stigma: 'low', access: 'high' },
        streak: 15
    },
    history: [
        { type: 'injection', status: 'completed', location: 'Yaba Youth Clinic', date: new Date(Date.now() - 140 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    settings: {
        isDarkMode: false,
        lowDataMode: false
    }
};

const app = {
    db: null,
    currentView: 'splash',
    toastTimeout: null,
    
    init() {
        this.loadDB();
        
        // Listen to system theme preference if not set locally
        if (this.db.settings.isDarkMode || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            this.toggleTheme(true, false);
        }
        
        this.updateUI();
    },

    loadDB() {
        const data = localStorage.getItem(DB_KEY);
        if (data) {
            this.db = JSON.parse(data);
        } else {
            this.db = JSON.parse(JSON.stringify(defaultDB));
            this.saveDB();
        }
    },

    saveDB() {
        localStorage.setItem(DB_KEY, JSON.stringify(this.db));
        this.updateUI();
    },
    
    resetDB() {
        localStorage.removeItem(DB_KEY);
        this.loadDB();
        this.navigate('splash');
        this.showToast("Demo Data Reset");
    },
    
    updateUI() {
        // Update Points everywhere
        document.querySelectorAll('.user-points-display').forEach(el => {
            el.innerHTML = `<span class="material-symbols-rounded" style="font-size: 16px;">stars</span> ${this.db.user.points} pts`;
        });
        
        document.querySelectorAll('.user-name-display').forEach(el => {
            el.textContent = this.db.user.name + ' 🌟';
        });
        
        this.checkInterventions();
    },

    navigate(viewId, navElement = null) {
        // Hide all views
        document.querySelectorAll('.view').forEach(el => {
            el.classList.remove('active');
        });
        
        // Show target view
        const targetView = document.getElementById(`view-${viewId}`);
        if(targetView) targetView.classList.add('active');
        
        this.currentView = viewId;
        
        // Manage Bottom Nav visibility
        const bottomNav = document.getElementById('bottom-nav');
        const showNavViews = ['dashboard', 'timeline', 'rewards', 'edu'];
        
        if (bottomNav) {
            if (showNavViews.includes(viewId)) {
                bottomNav.style.display = 'flex';
            } else {
                bottomNav.style.display = 'none';
            }
        }
        
        // Update Bottom Nav active state
        if (navElement && navElement.classList) {
            document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
            navElement.classList.add('active');
        } else if (showNavViews.includes(viewId) && bottomNav) {
            // Programmatic navigation syncs bottom nav
            document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
            const icons = { 'dashboard': 'home', 'timeline': 'calendar_month', 'edu': 'menu_book', 'rewards': 'redeem' };
            const query = Array.from(document.querySelectorAll('.nav-item')).find(el => el.innerHTML.includes(icons[viewId]));
            if(query) query.classList.add('active');
        }

        // special handling for visual animations
        if(viewId === 'dashboard') {
             setTimeout(() => this.updateRingProgress(this.db.user.adherenceRate), 50);
        } else {
             // reset ring for re-animation
             this.updateRingProgress(0);
        }
        
        // Scroll to top
        const appContainer = document.getElementById('app');
        if(appContainer) appContainer.scrollTop = 0;
    },
    
    toggleTheme(forceDark = null, save = true) {
        if (forceDark !== null) {
             this.db.settings.isDarkMode = forceDark;
        } else {
             this.db.settings.isDarkMode = !this.db.settings.isDarkMode;
        }
        
        if (save) this.saveDB();
        
        if (this.db.settings.isDarkMode) {
            document.body.classList.remove('theme-light');
            document.body.classList.add('theme-dark');
            document.querySelectorAll('.theme-icon-toggle').forEach(el => el.textContent = 'light_mode');
        } else {
            document.body.classList.remove('theme-dark');
            document.body.classList.add('theme-light');
            document.querySelectorAll('.theme-icon-toggle').forEach(el => el.textContent = 'dark_mode');
        }
    },
    
    updateRingProgress(percent) {
        const circle = document.getElementById('adherence-ring');
        if (!circle) return;
        const radius = circle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        
        // 0 offset = full circle
        const offset = circumference - (percent / 100) * circumference;
        circle.style.strokeDashoffset = offset;
        
        // update text color based on adherence
        const ringLabel = circle.nextElementSibling; // the .progress-label div
        if(percent < 80) {
            circle.style.stroke = "var(--accent-orange)";
        }
    },
    
    checkInterventions() {
        const nudgesContainer = document.getElementById('intervention-nudges');
        if(!nudgesContainer) return;
        
        nudgesContainer.innerHTML = '';
        
        // Check offline/low data mode
        if(!navigator.onLine || this.db.settings.lowDataMode) {
             nudgesContainer.innerHTML += `
             <div class="card mb-2" style="background: var(--card-bg); border: 1px dashed var(--border-color); padding: 12px; display: flex; align-items: center; gap: 8px;">
                 <span class="material-symbols-rounded text-muted" style="font-size: 16px;">cloud_off</span>
                 <span class="text-xs text-muted">Offline Mode. Your data is synced locally and safe.</span>
             </div>`;
        }
        
        if (this.db.user.status === 'at_risk') {
             // Show warning nudge
            nudgesContainer.innerHTML += `
            <div class="card" style="background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.3); align-items: flex-start;">
                <div class="flex items-center gap-2 mb-1">
                    <span class="material-symbols-rounded text-orange">warning</span>
                    <span class="font-bold text-sm" style="color: var(--accent-orange);">Let's reschedule your dose</span>
                </div>
                <p class="text-xs text-muted mb-2">You might have missed an injection. Chika, your peer navigator, is ready to help you discretely.</p>
                <button class="btn btn-outline" onclick="app.navigate('chat')" style="border-color: var(--accent-orange); color: var(--accent-orange); padding: 6px 12px; font-size: 0.8rem; width: max-content;">Chat Now</button>
            </div>`;
        } else if (this.db.user.adherenceRate >= 95) {
             // Motivation nudge
             nudgesContainer.innerHTML += `
            <div class="card" style="background: var(--primary-green-light); border: none; align-items: flex-start;">
                <div class="flex items-center gap-2 mb-1">
                    <span class="material-symbols-rounded text-green">task_alt</span>
                    <span class="font-bold text-sm" style="color: var(--primary-green);">You're on a ${this.db.user.streak} day streak!</span>
                </div>
                <p class="text-xs" style="color: var(--primary-green); opacity: 0.8;">Consistent protection gives peace of mind. Keep it up!</p>
            </div>`;
        }
    },
    
    submitAssessment() {
        this.db.user.points += 50;
        this.saveDB();
        this.navigate('dashboard');
        this.showToast('Assessment Completed! +50 pts');
    },

    submitCheckin() {
        this.db.user.points += 10;
        this.saveDB();
        this.showToast('Daily check-in completed! +10 pts');
    },
    
    toggleUserStatusDemo() {
        // Demo feature to show dynamic interventions
        if(this.db.user.status === 'active') {
             this.db.user.status = 'at_risk';
             this.db.user.adherenceRate = 75;
        } else {
             this.db.user.status = 'active';
             this.db.user.adherenceRate = 98;
        }
        this.saveDB();
        if(this.currentView === 'dashboard') {
             this.navigate('dashboard');
        }
        this.showToast('Test state modified: ' + this.db.user.status);
    },
    
    showToast(message) {
        const toast = document.getElementById('toast');
        if(!toast) return;
        toast.textContent = message;
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        toast.style.opacity = '1';
        
        if (this.toastTimeout) clearTimeout(this.toastTimeout);
        
        this.toastTimeout = setTimeout(() => {
            toast.style.transform = 'translateX(-50%) translateY(-100px)';
            toast.style.opacity = '0';
        }, 3000);
    }
};

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    app.init();
});
