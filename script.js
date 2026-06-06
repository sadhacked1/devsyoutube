/**
 * Multi Browser Video Monitoring Dashboard
 * Simultaneously monitor video playback across 20 browser environments
 */

// ============================================
// Browser Profile Definitions
// ============================================
const BROWSER_PROFILES = [
    {
        id: 'chrome-windows',
        name: 'Chrome Windows',
        icon: 'fab fa-chrome',
        iconClass: 'chrome',
        device: 'Desktop',
        resolution: '1920x1080',
        category: ['desktop', 'chrome'],
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36'
    },
    {
        id: 'chrome-mac',
        name: 'Chrome Mac',
        icon: 'fab fa-chrome',
        iconClass: 'chrome',
        device: 'Desktop',
        resolution: '2560x1440',
        category: ['desktop', 'chrome'],
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36'
    },
    {
        id: 'firefox-windows',
        name: 'Firefox Windows',
        icon: 'fab fa-firefox-browser',
        iconClass: 'firefox',
        device: 'Desktop',
        resolution: '1920x1080',
        category: ['desktop', 'firefox'],
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:126.0) Gecko/20100101 Firefox/126.0'
    },
    {
        id: 'firefox-linux',
        name: 'Firefox Linux',
        icon: 'fab fa-firefox-browser',
        iconClass: 'firefox',
        device: 'Desktop',
        resolution: '1920x1080',
        category: ['desktop', 'firefox'],
        userAgent: 'Mozilla/5.0 (X11; Linux x86_64; rv:126.0) Gecko/20100101 Firefox/126.0'
    },
    {
        id: 'edge-windows',
        name: 'Edge Windows',
        icon: 'fab fa-edge',
        iconClass: 'edge',
        device: 'Desktop',
        resolution: '1920x1080',
        category: ['desktop', 'chrome'],
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36 Edg/125.0.0.0'
    },
    {
        id: 'safari-mac',
        name: 'Safari Mac',
        icon: 'fab fa-safari',
        iconClass: 'safari',
        device: 'Desktop',
        resolution: '2560x1440',
        category: ['desktop', 'safari'],
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15'
    },
    {
        id: 'safari-iphone',
        name: 'Safari iPhone',
        icon: 'fab fa-safari',
        iconClass: 'safari',
        device: 'Mobile',
        resolution: '390x844',
        category: ['mobile', 'safari'],
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'
    },
    {
        id: 'chrome-android',
        name: 'Chrome Android',
        icon: 'fab fa-chrome',
        iconClass: 'chrome',
        device: 'Mobile',
        resolution: '412x915',
        category: ['mobile', 'chrome'],
        userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36'
    },
    {
        id: 'samsung-browser',
        name: 'Samsung Browser',
        icon: 'fas fa-globe',
        iconClass: 'samsung',
        device: 'Mobile',
        resolution: '412x915',
        category: ['mobile', 'chrome'],
        userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/25.0 Chrome/121.0.0.0 Mobile Safari/537.36'
    },
    {
        id: 'opera-desktop',
        name: 'Opera',
        icon: 'fab fa-opera',
        iconClass: 'opera',
        device: 'Desktop',
        resolution: '1920x1080',
        category: ['desktop', 'chrome'],
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36 OPR/111.0.0.0'
    },
    {
        id: 'brave-desktop',
        name: 'Brave',
        icon: 'fab fa-brave',
        iconClass: 'brave',
        device: 'Desktop',
        resolution: '1920x1080',
        category: ['desktop', 'chrome'],
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36 Brave/125'
    },
    {
        id: 'vivaldi-desktop',
        name: 'Vivaldi',
        icon: 'fas fa-compass',
        iconClass: 'vivaldi',
        device: 'Desktop',
        resolution: '1920x1080',
        category: ['desktop', 'chrome'],
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36 Vivaldi/6.7'
    },
    {
        id: 'arc-browser',
        name: 'Arc Browser',
        icon: 'fas fa-circle-half-stroke',
        iconClass: 'arc',
        device: 'Desktop',
        resolution: '2560x1440',
        category: ['desktop', 'chrome'],
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36 Arc/1.45'
    },
    {
        id: 'edge-android',
        name: 'Edge Android',
        icon: 'fab fa-edge',
        iconClass: 'edge',
        device: 'Mobile',
        resolution: '412x915',
        category: ['mobile', 'chrome'],
        userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36 EdgA/125.0.0.0'
    },
    {
        id: 'firefox-android',
        name: 'Firefox Android',
        icon: 'fab fa-firefox-browser',
        iconClass: 'firefox',
        device: 'Mobile',
        resolution: '412x915',
        category: ['mobile', 'firefox'],
        userAgent: 'Mozilla/5.0 (Android 14; Mobile; rv:126.0) Gecko/126.0 Firefox/126.0'
    },
    {
        id: 'chrome-tablet',
        name: 'Chrome Tablet',
        icon: 'fab fa-chrome',
        iconClass: 'chrome',
        device: 'Tablet',
        resolution: '1280x800',
        category: ['mobile', 'chrome'],
        userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-X910) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36'
    },
    {
        id: 'safari-ipad',
        name: 'Safari iPad',
        icon: 'fab fa-safari',
        iconClass: 'safari',
        device: 'Tablet',
        resolution: '1024x1366',
        category: ['mobile', 'safari'],
        userAgent: 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'
    },
    {
        id: 'brave-mobile',
        name: 'Brave Mobile',
        icon: 'fab fa-brave',
        iconClass: 'brave',
        device: 'Mobile',
        resolution: '412x915',
        category: ['mobile', 'chrome'],
        userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36 Brave/125'
    },
    {
        id: 'opera-mobile',
        name: 'Opera Mobile',
        icon: 'fab fa-opera',
        iconClass: 'opera',
        device: 'Mobile',
        resolution: '412x915',
        category: ['mobile', 'chrome'],
        userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36 OPR/83.0.0.0'
    },
    {
        id: 'custom-browser',
        name: 'Custom Browser',
        icon: 'fas fa-code',
        iconClass: 'chrome',
        device: 'Desktop',
        resolution: '1920x1080',
        category: ['desktop', 'chrome'],
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) CustomBrowser/1.0.0 Chrome/125.0.0.0 Safari/537.36'
    }
];

// ============================================
// Application State
// ============================================
const state = {
    currentVideoUrl: '',
    players: [],
    hlsInstances: [],
    isAutoplay: false,
    settings: {
        defaultVolume: 50,
        gridColumns: 5,
        showUADetails: true,
        lazyLoading: true
    },
    stats: {
        activePlayers: 0,
        totalViews: 0,
        onlinePlayers: 0,
        runningCount: 0,
        failedCount: 0
    },
    playbackStartTime: null,
    fpsInterval: null
};

// ============================================
// DOM Elements
// ============================================
const DOM = {
    landingScreen: document.getElementById('landing-screen'),
    dashboard: document.getElementById('dashboard'),
    enterBtn: document.getElementById('enter-dashboard'),
    videoUrlInput: document.getElementById('video-url'),
    addVideoBtn: document.getElementById('add-video-btn'),
    playerGrid: document.getElementById('player-grid'),
    emptyState: document.getElementById('empty-state'),
    themeToggle: document.getElementById('theme-toggle'),
    settingsBtn: document.getElementById('settings-btn'),
    settingsModal: document.getElementById('settings-modal'),
    closeSettings: document.getElementById('close-settings'),
    toastContainer: document.getElementById('toast-container'),
    
    // Stats elements
    activePlayers: document.getElementById('active-players'),
    totalViews: document.getElementById('total-views'),
    onlinePlayers: document.getElementById('online-players'),
    cpuBar: document.getElementById('cpu-bar'),
    cpuValue: document.getElementById('cpu-value'),
    memoryBar: document.getElementById('memory-bar'),
    memoryValue: document.getElementById('memory-value'),
    runningCount: document.getElementById('running-count'),
    failedCount: document.getElementById('failed-count'),
    networkStatus: document.getElementById('network-status'),
    playbackTime: document.getElementById('playback-time'),
    fpsIndicator: document.getElementById('fps-indicator'),
    
    // Control buttons
    playAll: document.getElementById('play-all'),
    pauseAll: document.getElementById('pause-all'),
    reloadAll: document.getElementById('reload-all'),
    muteAll: document.getElementById('mute-all'),
    unmuteAll: document.getElementById('unmute-all'),
    fullscreenToggle: document.getElementById('fullscreen-toggle'),
    autoplayToggle: document.getElementById('autoplay-toggle'),
    
    // Export buttons
    exportProfiles: document.getElementById('export-profiles'),
    exportSession: document.getElementById('export-session'),
    
    // Settings inputs
    defaultVolume: document.getElementById('default-volume'),
    volumeDisplay: document.getElementById('volume-display'),
    gridColumns: document.getElementById('grid-columns'),
    showUADetails: document.getElementById('show-ua-details'),
    lazyLoading: document.getElementById('lazy-loading')
};

// ============================================
// Utility Functions
// ============================================

/**
 * Show toast notification
 */
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-times-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    
    toast.innerHTML = `
        <i class="${icons[type]}"></i>
        <span class="toast-message">${message}</span>
    `;
    
    DOM.toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('hiding');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/**
 * Parse video URL and determine type
 */
function parseVideoUrl(url) {
    if (!url) return null;
    
    // YouTube
    const youtubeMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (youtubeMatch) {
        return {
            type: 'youtube',
            id: youtubeMatch[1],
            embedUrl: `[youtube.com](https://www.youtube.com/embed/${youtubeMatch)[1]}?autoplay=1&mute=1&enablejsapi=1`
        };
    }
    
    // Vimeo
    const vimeoMatch = url.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)(\d+)/);
    if (vimeoMatch) {
        return {
            type: 'vimeo',
            id: vimeoMatch[1],
            embedUrl: `[player.vimeo.com](https://player.vimeo.com/video/${vimeoMatch)[1]}?autoplay=1&muted=1`
        };
    }
    
    // HLS
    if (url.includes('.m3u8')) {
        return { type: 'hls', url: url };
    }
    
    // Direct video (MP4, WebM, etc.)
    if (url.match(/\.(mp4|webm|ogg|mov)(\?.*)?$/i) || url.includes('video')) {
        return { type: 'direct', url: url };
    }
    
    // Assume direct if nothing else matches
    return { type: 'direct', url: url };
}

/**
 * Format time as HH:MM:SS
 */
function formatTime(seconds) {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Download JSON file
 */
function downloadJSON(data, filename) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

// ============================================
// Player Card Creation
// ============================================

/**
 * Create a player card for a browser profile
 */
function createPlayerCard(profile, index) {
    const card = document.createElement('div');
    card.className = 'player-card';
    card.dataset.profileId = profile.id;
    card.dataset.categories = profile.category.join(' ');
    card.style.animationDelay = `${index * 0.05}s`;
    
    card.innerHTML = `
        <div class="card-header">
            <div class="browser-badge">
                <div class="browser-icon ${profile.iconClass}">
                    <i class="${profile.icon}"></i>
                </div>
                <span class="browser-name">${profile.name}</span>
            </div>
            <div class="status-indicator">
                <span class="status-dot" data-status="idle"></span>
                <span class="status-text">Idle</span>
            </div>
        </div>
        
        <div class="video-container">
            <div class="video-placeholder">
                <i class="fas fa-play-circle"></i>
                <span>Waiting for video...</span>
            </div>
        </div>
        
        <div class="ua-section" ${!state.settings.showUADetails ? 'style="display:none"' : ''}>
            <div class="ua-header">
                <span class="device-type">
                    <i class="fas fa-${profile.device === 'Mobile' ? 'mobile-alt' : profile.device === 'Tablet' ? 'tablet-alt' : 'desktop'}"></i>
                    ${profile.device}
                </span>
                <span class="resolution">${profile.resolution}</span>
            </div>
            <div class="ua-string">${profile.userAgent}</div>
        </div>
        
        <div class="card-controls">
            <button class="card-control-btn play-btn" title="Play">
                <i class="fas fa-play"></i>
            </button>
            <button class="card-control-btn pause-btn" title="Pause">
                <i class="fas fa-pause"></i>
            </button>
            <button class="card-control-btn reload-btn" title="Reload">
                <i class="fas fa-sync-alt"></i>
            </button>
            <button class="card-control-btn mute-btn" title="Toggle Mute">
                <i class="fas fa-volume-mute"></i>
            </button>
        </div>
    `;
    
    // Add event listeners for card controls
    const playBtn = card.querySelector('.play-btn');
    const pauseBtn = card.querySelector('.pause-btn');
    const reloadBtn = card.querySelector('.reload-btn');
    const muteBtn = card.querySelector('.mute-btn');
    
    playBtn.addEventListener('click', () => playCard(card));
    pauseBtn.addEventListener('click', () => pauseCard(card));
    reloadBtn.addEventListener('click', () => reloadCard(card));
    muteBtn.addEventListener('click', () => toggleMuteCard(card));
    
    return card;
}

/**
 * Initialize all player cards
 */
function initializePlayerCards() {
    DOM.playerGrid.innerHTML = '';
    state.players = [];
    state.hlsInstances = [];
    
    BROWSER_PROFILES.forEach((profile, index) => {
        const card = createPlayerCard(profile, index);
        DOM.playerGrid.appendChild(card);
        state.players.push({
            card: card,
            profile: profile,
            video: null,
            hls: null,
            isPlaying: false,
            isMuted: true
        });
    });
}

// ============================================
// Video Loading Functions
// ============================================

/**
 * Load video into a specific card
 */
function loadVideoInCard(playerIndex, videoData) {
    const player = state.players[playerIndex];
    const container = player.card.querySelector('.video-container');
    const placeholder = container.querySelector('.video-placeholder');
    const statusDot = player.card.querySelector('.status-dot');
    const statusText = player.card.querySelector('.status-text');
    
    // Clear existing content
    if (player.hls) {
        player.hls.destroy();
        player.hls = null;
    }
    
    const existingVideo = container.querySelector('video');
    const existingIframe = container.querySelector('iframe');
    if (existingVideo) existingVideo.remove();
    if (existingIframe) existingIframe.remove();
    
    if (placeholder) placeholder.style.display = 'none';
    
    statusDot.dataset.status = 'loading';
    statusText.textContent = 'Loading';
    
    if (videoData.type === 'youtube' || videoData.type === 'vimeo') {
        // Create iframe for YouTube/Vimeo
        const iframe = document.createElement('iframe');
        iframe.src = videoData.embedUrl;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        iframe.loading = state.settings.lazyLoading ? 'lazy' : 'eager';
        
        iframe.onload = () => {
            statusDot.dataset.status = 'playing';
            statusDot.classList.add('playing');
            statusText.textContent = 'Playing';
            player.isPlaying = true;
            updateStats();
        };
        
        iframe.onerror = () => {
            statusDot.dataset.status = 'error';
            statusDot.classList.add('error');
            statusText.textContent = 'Error';
            state.stats.failedCount++;
            updateStats();
        };
        
        container.appendChild(iframe);
        player.video = iframe;
        
    } else {
        // Create video element for direct/HLS
        const video = document.createElement('video');
        video.controls = true;
        video.muted = true;
        video.playsInline = true;
        video.volume = state.settings.defaultVolume / 100;
        
        if (videoData.type === 'hls' && Hls.isSupported()) {
            const hls = new Hls({
                maxBufferLength: 30,
                maxMaxBufferLength: 60
            });
            
            hls.loadSource(videoData.url);
            hls.attachMedia(video);
            
            hls.on(Hls.Events.MANIFEST_PARSED, () => {
                if (state.isAutoplay) {
                    video.play().catch(() => {});
                }
            });
            
            hls.on(Hls.Events.ERROR, (event, data) => {
                if (data.fatal) {
                    statusDot.dataset.status = 'error';
                    statusDot.classList.add('error');
                    statusText.textContent = 'Error';
                    state.stats.failedCount++;
                    updateStats();
                }
            });
            
            player.hls = hls;
            state.hlsInstances.push(hls);
            
        } else if (videoData.type === 'hls' && video.canPlayType('application/vnd.apple.mpegurl')) {
            // Native HLS support (Safari)
            video.src = videoData.url;
        } else {
            // Direct video
            video.src = videoData.url;
        }
        
        video.addEventListener('loadeddata', () => {
            statusDot.dataset.status = 'online';
            statusDot.classList.add('online');
            statusText.textContent = 'Ready';
        });
        
        video.addEventListener('playing', () => {
            statusDot.dataset.status = 'playing';
            statusDot.classList.remove('online');
            statusDot.classList.add('playing');
            statusText.textContent = 'Playing';
            player.isPlaying = true;
            updateStats();
        });
        
        video.addEventListener('pause', () => {
            statusDot.dataset.status = 'paused';
            statusText.textContent = 'Paused';
            player.isPlaying = false;
            updateStats();
        });
        
        video.addEventListener('error', () => {
            statusDot.dataset.status = 'error';
            statusDot.classList.add('error');
            statusText.textContent = 'Error';
            state.stats.failedCount++;
            updateStats();
        });
        
        container.appendChild(video);
        player.video = video;
        
        if (state.isAutoplay) {
            video.play().catch(() => {});
        }
    }
    
    state.stats.activePlayers++;
    state.stats.onlinePlayers++;
    updateStats();
}

/**
 * Load video in all cards
 */
function loadVideoInAllCards(url) {
    const videoData = parseVideoUrl(url);
    
    if (!videoData) {
        showToast('Invalid video URL', 'error');
        return;
    }
    
    state.currentVideoUrl = url;
    state.stats.activePlayers = 0;
    state.stats.onlinePlayers = 0;
    state.stats.failedCount = 0;
    state.stats.runningCount = 0;
    state.playbackStartTime = Date.now();
    
    DOM.emptyState.classList.add('hidden');
    
    state.players.forEach((player, index) => {
        // Stagger loading slightly to reduce network congestion
        setTimeout(() => {
            loadVideoInCard(index, videoData);
        }, index * 100);
    });
    
    showToast('Loading video in all players...', 'info');
    state.stats.totalViews++;
    updateStats();
}

// ============================================
// Player Control Functions
// ============================================

function playCard(card) {
    const player = state.players.find(p => p.card === card);
    if (player && player.video) {
        if (player.video.tagName === 'VIDEO') {
            player.video.play().catch(() => {});
        }
    }
}

function pauseCard(card) {
    const player = state.players.find(p => p.card === card);
    if (player && player.video) {
        if (player.video.tagName === 'VIDEO') {
            player.video.pause();
        }
    }
}

function reloadCard(card) {
    const player = state.players.find(p => p.card === card);
    if (player && state.currentVideoUrl) {
        const videoData = parseVideoUrl(state.currentVideoUrl);
        const index = state.players.indexOf(player);
        loadVideoInCard(index, videoData);
    }
}

function toggleMuteCard(card) {
    const player = state.players.find(p => p.card === card);
    if (player && player.video && player.video.tagName === 'VIDEO') {
        player.video.muted = !player.video.muted;
        player.isMuted = player.video.muted;
        
        const muteBtn = card.querySelector('.mute-btn i');
        muteBtn.className = player.isMuted ? 'fas fa-volume-mute' : 'fas fa-volume-up';
    }
}

function playAll() {
    state.players.forEach(player => {
        if (player.video && player.video.tagName === 'VIDEO') {
            player.video.play().catch(() => {});
        }
    });
    showToast('Playing all videos', 'success');
}

function pauseAll() {
    state.players.forEach(player => {
        if (player.video && player.video.tagName === 'VIDEO') {
            player.video.pause();
        }
    });
    showToast('Paused all videos', 'info');
}

function reloadAll() {
    if (state.currentVideoUrl) {
        loadVideoInAllCards(state.currentVideoUrl);
        showToast('Reloading all players...', 'info');
    }
}

function muteAll() {
    state.players.forEach(player => {
        if (player.video && player.video.tagName === 'VIDEO') {
            player.video.muted = true;
            player.isMuted = true;
            
            const muteBtn = player.card.querySelector('.mute-btn i');
            muteBtn.className = 'fas fa-volume-mute';
        }
    });
    showToast('Muted all videos', 'info');
}

function unmuteAll() {
    state.players.forEach(player => {
        if (player.video && player.video.tagName === 'VIDEO') {
            player.video.muted = false;
            player.isMuted = false;
            
            const muteBtn = player.card.querySelector('.mute-btn i');
            muteBtn.className = 'fas fa-volume-up';
        }
    });
    showToast('Unmuted all videos', 'info');
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
        DOM.fullscreenToggle.innerHTML = '<i class="fas fa-compress"></i>';
    } else {
        document.exitFullscreen();
        DOM.fullscreenToggle.innerHTML = '<i class="fas fa-expand"></i>';
    }
}

// ============================================
// Filter Functions
// ============================================

function filterCards(filter) {
    state.players.forEach(player => {
        const categories = player.card.dataset.categories;
        
        if (filter === 'all') {
            player.card.classList.remove('filtered-out');
        } else if (categories.includes(filter)) {
            player.card.classList.remove('filtered-out');
        } else {
            player.card.classList.add('filtered-out');
        }
    });
}

// ============================================
// Stats and Monitoring
// ============================================

function updateStats() {
    let playing = 0;
    let online = 0;
    
    state.players.forEach(player => {
        if (player.isPlaying) playing++;
        const statusDot = player.card.querySelector('.status-dot');
        if (statusDot.dataset.status !== 'error' && statusDot.dataset.status !== 'idle') {
            online++;
        }
    });
    
    state.stats.runningCount = playing;
    state.stats.onlinePlayers = online;
    
    DOM.activePlayers.textContent = state.stats.activePlayers;
    DOM.totalViews.textContent = state.stats.totalViews;
    DOM.onlinePlayers.textContent = state.stats.onlinePlayers;
    DOM.runningCount.textContent = state.stats.runningCount;
    DOM.failedCount.textContent = state.stats.failedCount;
}

function updateSimulatedMetrics() {
    // Simulated CPU and memory usage
    const cpuUsage = Math.min(95, 20 + (state.stats.runningCount * 3) + Math.random() * 10);
    const memoryUsage = Math.min(90, 30 + (state.stats.activePlayers * 2) + Math.random() * 5);
    
    DOM.cpuBar.style.width = `${cpuUsage}%`;
    DOM.cpuValue.textContent = `${Math.round(cpuUsage)}%`;
    DOM.memoryBar.style.width = `${memoryUsage}%`;
    DOM.memoryValue.textContent = `${Math.round(memoryUsage)}%`;
    
    // Simulated FPS
    const fps = Math.floor(55 + Math.random() * 10);
    DOM.fpsIndicator.textContent = fps;
    
    // Network status
    DOM.networkStatus.textContent = navigator.onLine ? 'Online' : 'Offline';
    
    // Playback time
    if (state.playbackStartTime) {
        const elapsed = Math.floor((Date.now() - state.playbackStartTime) / 1000);
        DOM.playbackTime.textContent = formatTime(elapsed);
    }
}

// ============================================
// Export Functions
// ============================================

function exportProfiles() {
    const profiles = BROWSER_PROFILES.map(p => ({
        id: p.id,
        name: p.name,
        device: p.device,
        resolution: p.resolution,
        userAgent: p.userAgent,
        categories: p.category
    }));
    
    downloadJSON(profiles, 'browser-profiles.json');
    showToast('Profiles exported successfully', 'success');
}

function exportSession() {
    const sessionData = {
        exportDate: new Date().toISOString(),
        currentVideoUrl: state.currentVideoUrl,
        stats: state.stats,
        settings: state.settings,
        playerStates: state.players.map(p => ({
            profileId: p.profile.id,
            isPlaying: p.isPlaying,
            isMuted: p.isMuted,
            status: p.card.querySelector('.status-dot').dataset.status
        }))
    };
    
    downloadJSON(sessionData, `session-${Date.now()}.json`);
    showToast('Session exported successfully', 'success');
}

// ============================================
// Theme Functions
// ============================================

function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    const icon = DOM.themeToggle.querySelector('i');
    icon.className = newTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}

function loadSavedTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const icon = DOM.themeToggle.querySelector('i');
    icon.className = savedTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}

// ============================================
// Settings Functions
// ============================================

function openSettings() {
    DOM.settingsModal.classList.add('active');
}

function closeSettings() {
    DOM.settingsModal.classList.remove('active');
}

function updateGridColumns(columns) {
    document.documentElement.style.setProperty('--grid-columns', columns);
    state.settings.gridColumns = parseInt(columns);
}

function toggleUADetails(show) {
    state.settings.showUADetails = show;
    document.querySelectorAll('.ua-section').forEach(section => {
        section.style.display = show ? 'block' : 'none';
    });
}

// ============================================
// Event Listeners
// ============================================

function initEventListeners() {
    // Landing screen
    DOM.enterBtn.addEventListener('click', () => {
        DOM.landingScreen.classList.add('fade-out');
        setTimeout(() => {
            DOM.landingScreen.style.display = 'none';
            DOM.dashboard.classList.remove('hidden');
            initializePlayerCards();
        }, 500);
    });
    
    // Add video
    DOM.addVideoBtn.addEventListener('click', () => {
        const url = DOM.videoUrlInput.value.trim();
        if (url) {
            loadVideoInAllCards(url);
        } else {
            showToast('Please enter a video URL', 'warning');
        }
    });
    
    DOM.videoUrlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const url = DOM.videoUrlInput.value.trim();
            if (url) {
                loadVideoInAllCards(url);
            }
        }
    });
    
    // Theme toggle
    DOM.themeToggle.addEventListener('click', toggleTheme);
    
    // Settings
    DOM.settingsBtn.addEventListener('click', openSettings);
    DOM.closeSettings.addEventListener('click', closeSettings);
    DOM.settingsModal.addEventListener('click', (e) => {
        if (e.target === DOM.settingsModal) closeSettings();
    });
    
    // Global controls
    DOM.playAll.addEventListener('click', playAll);
    DOM.pauseAll.addEventListener('click', pauseAll);
    DOM.reloadAll.addEventListener('click', reloadAll);
    DOM.muteAll.addEventListener('click', muteAll);
    DOM.unmuteAll.addEventListener('click', unmuteAll);
    DOM.fullscreenToggle.addEventListener('click', toggleFullscreen);
    
    // Autoplay toggle
    DOM.autoplayToggle.addEventListener('change', (e) => {
        state.isAutoplay = e.target.checked;
    });
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterCards(btn.dataset.filter);
        });
    });
    
    // Export buttons
    DOM.exportProfiles.addEventListener('click', exportProfiles);
    DOM.exportSession.addEventListener('click', exportSession);
    
    // Settings inputs
    DOM.defaultVolume.addEventListener('input', (e) => {
        state.settings.defaultVolume = parseInt(e.target.value);
        DOM.volumeDisplay.textContent = `${e.target.value}%`;
    });
    
    DOM.gridColumns.addEventListener('change', (e) => {
        updateGridColumns(e.target.value);
    });
    
    DOM.showUADetails.addEventListener('change', (e) => {
        toggleUADetails(e.target.checked);
    });
    
    DOM.lazyLoading.addEventListener('change', (e) => {
        state.settings.lazyLoading = e.target.checked;
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT') return;
        
        switch(e.key.toLowerCase()) {
            case ' ':
                e.preventDefault();
                state.players.some(p => p.isPlaying) ? pauseAll() : playAll();
                break;
            case 'm':
                state.players.some(p => !p.isMuted) ? muteAll() : unmuteAll();
                break;
            case 'r':
                reloadAll();
                break;
            case 'f':
                toggleFullscreen();
                break;
        }
    });
    
    // Online/offline status
    window.addEventListener('online', () => {
        DOM.networkStatus.textContent = 'Online';
        showToast('Connection restored', 'success');
    });
    
    window.addEventListener('offline', () => {
        DOM.networkStatus.textContent = 'Offline';
        showToast('Connection lost', 'error');
    });
}

// ============================================
// Initialization
// ============================================

function init() {
    loadSavedTheme();
    initEventListeners();
    
    // Start metrics update interval
    setInterval(updateSimulatedMetrics, 1000);
    
    // Start stats update interval
    setInterval(updateStats, 2000);
}

// Start the application
document.addEventListener('DOMContentLoaded', init);
