// --- VIP Key Login Logic ---
const VALID_KEY = "TIPA-VIP";

const loginScreen = document.getElementById('login-screen');
const dashboard = document.getElementById('main-dashboard');
const loginBtn = document.getElementById('login-btn');
const keyInput = document.getElementById('vip-key-input');
const toastContainer = document.getElementById('toast-container');

function attemptLogin() {
    const val = keyInput.value.trim().toUpperCase();
    if(val === VALID_KEY) {
        // Success
        loginBtn.innerHTML = `<i class="ph ph-spinner ph-spin"></i> VERIFYING...`;
        setTimeout(() => {
            showToast('VIP Key Verified! Welcome.');
            loginScreen.classList.add('fade-out');
            setTimeout(() => {
                loginScreen.classList.add('hidden');
                dashboard.classList.remove('hidden');
                initDashboard();
            }, 500);
        }, 800);
    } else {
        // Fail
        showToast('Invalid VIP Key!', 'error');
        keyInput.parentElement.classList.add('shake');
        setTimeout(() => {
            keyInput.parentElement.classList.remove('shake');
        }, 500);
    }
}

loginBtn.addEventListener('click', attemptLogin);
keyInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') attemptLogin();
});


// --- Dashboard Logic ---
const featuresData = [
    { id: '01', name: 'AIMLOCK PRO', subtitle: 'Aim Assist Simulator', description: 'Visual demonstration of an aim-assistance interface.', status: 'INACTIVE', icon: 'ph-crosshair', type: 'progress', toastMsg: 'Aimlock Pro simulator enabled' },
    { id: '02', name: 'SENSI FREE FIRE', subtitle: 'Sensitivity Preset', description: 'Create and preview custom sensitivity profiles.', status: 'INACTIVE', icon: 'ph-sliders-horizontal', type: 'stats', stats: { 'X-Axis': '120%', 'Y-Axis': '145%' }, toastMsg: 'Sensitivity profile loaded' },
    { id: '03', name: 'ESP VIP', subtitle: 'Visual Overlay Simulator', description: 'Preview a futuristic visual-overlay interface.', status: 'INACTIVE', icon: 'ph-eye', type: 'toggle', toastMsg: 'ESP VIP visual overlay activated' },
    { id: '04', name: 'BUFF FPS', subtitle: 'FPS Performance Mode', description: 'Monitor and simulate a high-performance FPS profile.', show: 'FPS Target: 60–120 FPS', status: 'INACTIVE', icon: 'ph-gauge', type: 'stats', stats: { 'Current FPS': '118', 'Target': '120' }, toastMsg: 'FPS mode activated' },
    { id: '05', name: 'TOUCH RESPONSE', subtitle: 'Touch Response Tuning', description: 'Visualize touch-response and sensitivity settings.', show: 'Response: 94%', status: 'INACTIVE', icon: 'ph-hand-tap', type: 'progress', progressVal: '94%', toastMsg: 'Touch response tuned to 94%' },
    { id: '06', name: 'NETWORK BOOST', subtitle: 'Network Monitor', description: 'Monitor connection quality, latency and network stability.', show: 'Ping: dynamically changing', status: 'INACTIVE', icon: 'ph-wifi-high', type: 'ping', toastMsg: 'Network monitor started' },
    { id: '07', name: 'RAM CLEANER', subtitle: 'Memory Optimization', description: 'Visual demonstration of memory usage optimization.', show: 'RAM Usage dynamically changing.', status: 'INACTIVE', icon: 'ph-memory', type: 'ram', toastMsg: 'Memory optimization completed' },
    { id: '08', name: 'GAME BOOSTER', subtitle: 'Gaming Performance Profile', description: 'Switch between Balanced, Performance and Ultra modes.', modes: ['BALANCED', 'PERFORMANCE', 'ULTRA'], status: 'INACTIVE', icon: 'ph-rocket-launch', type: 'modes', toastMsg: 'Game booster profile updated' },
    { id: '09', name: 'DEVICE OPTIMIZER', subtitle: 'Device Performance Monitor', description: 'Monitor CPU, RAM, battery, temperature and storage.', show: ['CPU', 'RAM', 'BATTERY', 'TEMPERATURE', 'STORAGE'], status: 'INACTIVE', icon: 'ph-cpu', type: 'grid', toastMsg: 'Device monitoring active' },
    { id: '10', name: 'AUTO OPTIMIZE', subtitle: 'One-Tap Optimization', description: 'Run a complete visual optimization sequence.', status: 'INACTIVE', icon: 'ph-lightning', type: 'auto', toastMsg: 'Optimization sequence initiated' }
];

const grid = document.getElementById('feature-grid');
const modalOverlay = document.getElementById('feature-modal');
const modalCloseBtn = document.getElementById('modal-close');
let activeIntervals = [];

function initDashboard() {
    grid.innerHTML = '';
    featuresData.forEach(feature => {
        const card = document.createElement('div');
        card.className = 'feature-card';
        card.onclick = (e) => {
            if(e.target.closest('.toggle-switch')) return;
            openModal(feature);
        };
        
        let statusClass = `status-${feature.status.toLowerCase()}`;
        card.innerHTML = `
            <div class="card-header">
                <div class="card-icon"><i class="ph ${feature.icon}"></i></div>
                <span class="card-status ${statusClass}">${feature.status}</span>
            </div>
            <div class="card-content">
                <div class="card-number">${feature.id}</div>
                <h3 class="card-title">${feature.name}</h3>
                <div class="card-subtitle">${feature.subtitle}</div>
                <p class="card-desc">${feature.description}</p>
            </div>
            <div class="card-footer">
                <label class="toggle-switch">
                    <input type="checkbox" class="toggle-input" onchange="handleToggle(this, '${feature.toastMsg}')">
                    <span class="toggle-slider"></span>
                </label>
                <i class="ph ph-arrow-right card-arrow"></i>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openModal(feature) {
    document.getElementById('modal-icon').innerHTML = `<i class="ph ${feature.icon}"></i>`;
    document.getElementById('modal-title').textContent = feature.name;
    document.getElementById('modal-status').textContent = feature.status;
    document.getElementById('modal-desc').textContent = feature.description;
    
    const statusClass = `status-${feature.status.toLowerCase()}`;
    document.getElementById('modal-status').className = `modal-status card-status ${statusClass}`;

    setupModalVisuals(feature);
    modalOverlay.classList.add('active');
}

function closeModal() {
    modalOverlay.classList.remove('active');
    activeIntervals.forEach(clearInterval);
    activeIntervals = [];
}

modalCloseBtn.onclick = closeModal;
modalOverlay.onclick = (e) => { if(e.target === modalOverlay) closeModal(); };

function setupModalVisuals(feature) {
    const visualContainer = document.getElementById('modal-visual');
    const actionsContainer = document.getElementById('modal-actions');
    
    visualContainer.innerHTML = '';
    actionsContainer.innerHTML = '';

    if(feature.type === 'progress' || feature.id === '01') {
        visualContainer.innerHTML = `
            <div class="vis-text">Simulating Interface...</div>
            <div class="vis-bar"><div class="vis-progress" style="width: 0%"></div></div>
        `;
        setTimeout(() => {
            const pBar = visualContainer.querySelector('.vis-progress');
            if(pBar) pBar.style.width = feature.progressVal || '100%';
        }, 100);
        
        if (feature.id === '01') {
            actionsContainer.innerHTML = `
                <input type="file" id="aimlock-file-input" style="display: none;" onchange="handleAimlockFile(this)">
                <button class="btn-primary" style="flex: 1; padding: 12px; font-size: 0.9rem;" onclick="document.getElementById('aimlock-file-input').click()"><i class="ph ph-folder-open"></i> OPEN FILE</button>
                <button class="btn-primary" style="flex: 1; padding: 12px; font-size: 0.9rem;" onclick="window.btnFeedback(this, '${feature.toastMsg}')"><i class="ph ph-play"></i> ENABLE</button>
            `;
        } else {
            actionsContainer.innerHTML = `<button class="btn-primary" onclick="window.btnFeedback(this, '${feature.toastMsg}')"><i class="ph ph-play"></i> ENABLE SIMULATOR</button>`;
        }
    } 
    else if(feature.type === 'stats') {
        let html = '<div class="vis-grid">';
        for(let key in feature.stats) html += `<div class="vis-stat"><div class="vis-stat-label">${key}</div><div class="vis-stat-value">${feature.stats[key]}</div></div>`;
        html += '</div>';
        visualContainer.innerHTML = html;
        actionsContainer.innerHTML = `<button class="btn-primary" onclick="window.btnFeedback(this, '${feature.toastMsg}')"><i class="ph ph-check"></i> APPLY PROFILE</button>`;
    }
    else if(feature.type === 'ping') {
        visualContainer.innerHTML = `
            <div class="vis-text" style="font-size: 2rem; display: flex; align-items:center; gap:10px;">
                <i class="ph ph-wifi-high"></i> <span id="ping-val">42</span> ms
            </div>
            <div style="color:var(--success); font-size: 0.8rem;">CONNECTION STABLE</div>
        `;
        const int = setInterval(() => {
            const pingEl = document.getElementById('ping-val');
            if(pingEl) pingEl.textContent = Math.floor(Math.random() * 20) + 35;
        }, 1500);
        activeIntervals.push(int);
        actionsContainer.innerHTML = `<button class="btn-primary" onclick="window.btnFeedback(this, '${feature.toastMsg}')"><i class="ph ph-arrows-clockwise"></i> REFRESH</button>`;
    }
    else if(feature.type === 'ram') {
        visualContainer.innerHTML = `
            <div class="vis-text" style="font-size: 2rem; display: flex; align-items:center; gap:10px;">
                <i class="ph ph-memory"></i> <span id="ram-val">78</span>%
            </div>
            <div class="vis-bar"><div class="vis-progress" id="ram-bar" style="width: 78%"></div></div>
        `;
        const int = setInterval(() => {
            const r = Math.floor(Math.random() * 15) + 65;
            const el = document.getElementById('ram-val');
            const bar = document.getElementById('ram-bar');
            if(el) el.textContent = r;
            if(bar) bar.style.width = r + '%';
        }, 2000);
        activeIntervals.push(int);
        actionsContainer.innerHTML = `<button class="btn-primary" onclick="window.btnFeedback(this, '${feature.toastMsg}')"><i class="ph ph-broom"></i> CLEAN NOW</button>`;
    }
    else if(feature.type === 'modes') {
        visualContainer.innerHTML = `
            <div style="width:100%; display:flex; flex-direction:column; gap:10px;">
                ${feature.modes.map(m => `
                    <div class="btn-secondary ${m === feature.status ? 'active' : ''}" onclick="selectMode(this, '${m}')">${m}</div>
                `).join('')}
            </div>
        `;
    }
    else if(feature.type === 'grid') {
        const stats = { CPU: '45%', RAM: '62%', BATTERY: '89%', TEMP: '38°C', STORAGE: '42GB' };
        let html = '<div class="vis-grid">';
        for(let key in stats) html += `<div class="vis-stat"><div class="vis-stat-label">${key}</div><div class="vis-stat-value">${stats[key]}</div></div>`;
        html += '</div>';
        visualContainer.innerHTML = html;
        actionsContainer.innerHTML = `<button class="btn-primary" onclick="window.btnFeedback(this, '${feature.toastMsg}')"><i class="ph ph-shield-check"></i> VERIFY HEALTH</button>`;
    }
    else if(feature.type === 'auto') {
        visualContainer.innerHTML = `
            <div class="vis-text" id="auto-status-text">READY TO OPTIMIZE</div>
            <div class="vis-bar"><div class="vis-progress" id="auto-bar" style="width: 0%"></div></div>
        `;
        actionsContainer.innerHTML = `<button class="btn-primary" id="auto-btn" onclick="runAutoOptimize()"><i class="ph ph-lightning"></i> OPTIMIZE NOW</button>`;
    }
    else {
        visualContainer.innerHTML = `<div class="vis-text">INTERFACE PREVIEW</div>`;
        actionsContainer.innerHTML = `<button class="btn-primary" onclick="window.btnFeedback(this, '${feature.toastMsg}')">ACTIVATE</button>`;
    }
}

window.btnFeedback = function(btn, msg) {
    showToast(msg);
    const originalHtml = btn.innerHTML;
    btn.innerHTML = `<i class="ph ph-check"></i> APPLIED`;
    btn.style.background = 'var(--accent)';
    btn.style.color = '#000';
    setTimeout(() => {
        btn.innerHTML = originalHtml;
        btn.style.background = '';
        btn.style.color = '';
    }, 1500);
};

window.selectMode = function(el, mode) {
    const siblings = el.parentElement.querySelectorAll('.btn-secondary');
    siblings.forEach(s => s.classList.remove('active'));
    el.classList.add('active');
    showToast(`Mode set to ${mode}`);
};

window.runAutoOptimize = function() {
    const btn = document.getElementById('auto-btn');
    const statusTxt = document.getElementById('auto-status-text');
    const bar = document.getElementById('auto-bar');
    
    if(!btn) return;
    btn.disabled = true;
    btn.innerHTML = `<i class="ph ph-spinner ph-spin"></i> PROCESSING`;
    
    const steps = [
        { t: 0, text: 'SCANNING...', p: 20 },
        { t: 1000, text: 'ANALYZING...', p: 50 },
        { t: 2000, text: 'OPTIMIZING...', p: 80 },
        { t: 3000, text: 'FINALIZING...', p: 95 },
        { t: 4000, text: '✓ OPTIMIZATION COMPLETE (100%)', p: 100 }
    ];
    
    steps.forEach(step => {
        setTimeout(() => {
            if(statusTxt) statusTxt.textContent = step.text;
            if(bar) bar.style.width = step.p + '%';
            
            if(step.p === 100) {
                btn.innerHTML = `<i class="ph ph-check-circle"></i> COMPLETED`;
                btn.style.background = 'var(--accent)';
                btn.style.color = '#000';
                showToast('Optimization complete!');
            }
        }, step.t);
    });
};

window.handleToggle = function(input, msg) {
    if(input.checked) showToast(msg);
    else showToast('Feature disabled', 'warn');
};

window.showToast = function(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    
    let icon = 'ph-check-circle';
    let color = 'var(--accent)';
    
    if(type === 'error') {
        icon = 'ph-x-circle';
        color = 'var(--danger)';
    } else if (type === 'warn') {
        icon = 'ph-warning-circle';
        color = 'var(--warning)';
    }
    
    toast.style.borderLeft = `4px solid ${color}`;
    toast.innerHTML = `<i class="ph ${icon} toast-icon" style="color: ${color}"></i> <span>${message}</span>`;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('fadeOut');
        setTimeout(() => toast.remove(), 400);
    }, 2500);
};

window.handleAimlockFile = function(input) {
    if(input.files && input.files.length > 0) {
        const fileName = input.files[0].name;
        showToast(`Cài đặt ${fileName} thành công!`);
        input.value = ''; 
    }
};

// Start particles effect
function createParticles() {
    const container = document.getElementById('particles');
    if(!container) return;
    for(let i=0; i<30; i++) {
        const p = document.createElement('div');
        p.style.position = 'absolute';
        p.style.width = Math.random() * 3 + 'px';
        p.style.height = p.style.width;
        p.style.background = 'rgba(0, 255, 170, 0.5)';
        p.style.borderRadius = '50%';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.top = Math.random() * 100 + 'vh';
        p.style.animation = `floatGlow ${Math.random()*10 + 5}s linear infinite`;
        p.style.opacity = Math.random() * 0.5;
        container.appendChild(p);
    }
}
createParticles();
