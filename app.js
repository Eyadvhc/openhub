const APPS = [
  // Games
  {
    id: 'steam',
    name: 'Steam',
    category: 'Games',
    desc: 'Leading PC gaming platform, store, and launcher.',
    pacman: 'steam',
    deb: 'https://cdn.akamai.steamstatic.com/client/installer/steam.deb',
    win: 'https://cdn.akamai.steamstatic.com/client/installer/SteamSetup.exe',
    winget: 'Valve.Steam'
  },
  {
    id: 'epic-games',
    name: 'Epic Games Launcher',
    category: 'Games',
    desc: 'Official Epic Games store and launcher for Fortnite, Rocket League, and free weekly games.',
    pacman: null,
    deb: null,
    win: 'https://launcher-public-service-prod06.ol.epicgames.com/launcher/api/installer/download/EpicGamesLauncherInstaller.msi',
    winget: 'EpicGames.EpicGamesLauncher'
  },
  {
    id: 'lutris',
    name: 'Lutris',
    category: 'Games',
    desc: 'Open gaming platform for Linux managing Wine, Steam, and emulators.',
    pacman: 'lutris',
    deb: 'https://github.com/lutris/lutris/releases/latest',
    win: null,
    winget: null
  },
  {
    id: 'heroic',
    name: 'Heroic Games Launcher',
    category: 'Games',
    desc: 'Open-source Epic Games, GOG, and Amazon Games launcher.',
    pacman: 'heroic-games-launcher-bin',
    deb: 'https://github.com/Heroic-Games-Launcher/HeroicGamesLauncher/releases/latest',
    win: 'https://github.com/Heroic-Games-Launcher/HeroicGamesLauncher/releases/latest',
    winget: 'HeroicGamesLauncher.HeroicGamesLauncher'
  },
  {
    id: 'artcraft-launcher',
    name: 'ArtCraft Launcher',
    category: 'Games',
    desc: 'Custom game launcher and mod/profile manager.',
    pacman: null,
    deb: 'https://github.com/',
    win: 'https://github.com/',
    winget: null
  },
  // Video Editing
  {
    id: 'obs',
    name: 'OBS Studio',
    category: 'Video Editing',
    desc: 'Free and open-source software for video recording and live streaming.',
    pacman: 'obs-studio',
    deb: 'https://obsproject.com/download',
    win: 'https://obsproject.com/download',
    winget: 'OBSProject.OBSStudio'
  },
  {
    id: 'kdenlive',
    name: 'Kdenlive',
    category: 'Video Editing',
    desc: 'Powerful, open-source multi-track video editor.',
    pacman: 'kdenlive',
    deb: 'https://kdenlive.org/en/download/',
    win: 'https://kdenlive.org/en/download/',
    winget: 'KDE.Kdenlive'
  },
  {
    id: 'davinci',
    name: 'DaVinci Resolve',
    category: 'Video Editing',
    desc: 'Professional editing, color correction, VFX, and audio post-production.',
    pacman: 'davinci-resolve',
    deb: 'https://www.blackmagicdesign.com/products/davinciresolve',
    win: 'https://www.blackmagicdesign.com/products/davinciresolve',
    winget: null
  },
  // Coding
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'Coding',
    desc: 'Lightweight, extensible code editor with built-in Git and debugging.',
    pacman: 'code',
    deb: 'https://code.visualstudio.com/sha/download?build=stable&os=linux-deb-x64',
    win: 'https://code.visualstudio.com/sha/download?build=stable&os=win32-x64-user',
    winget: 'Microsoft.VisualStudioCode'
  },
  {
    id: 'neovim',
    name: 'Neovim',
    category: 'Coding',
    desc: 'Hyperextensible Vim-based text editor built for speed and Lua config.',
    pacman: 'neovim',
    deb: 'https://github.com/neovim/neovim/releases/latest',
    win: 'https://github.com/neovim/neovim/releases/latest',
    winget: 'Neovim.Neovim'
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Coding',
    desc: 'Distributed version control system for tracking source code.',
    pacman: 'git',
    deb: 'https://git-scm.com/downloads/linux',
    win: 'https://git-scm.com/downloads/win',
    winget: 'Git.Git'
  },
  // AI Tools
  {
    id: 'ollama',
    name: 'Ollama',
    category: 'AI Tools',
    desc: 'Run open-source LLMs (Llama, Mistral, Qwen) locally on your machine.',
    pacman: 'ollama',
    deb: 'https://ollama.com/download/linux',
    win: 'https://ollama.com/download/OllamaSetup.exe',
    winget: 'Ollama.Ollama'
  },
  {
    id: 'lmstudio',
    name: 'LM Studio',
    category: 'AI Tools',
    desc: 'Discover, download, and run local LLMs with a clean desktop UI.',
    pacman: 'lmstudio',
    deb: 'https://lmstudio.ai/download',
    win: 'https://lmstudio.ai/download',
    winget: 'ElementLabs.LMStudio'
  },
  {
    id: 'jan',
    name: 'Jan AI',
    category: 'AI Tools',
    desc: 'Open-source offline alternative to ChatGPT that runs 100% locally.',
    pacman: 'jan-bin',
    deb: 'https://jan.ai/',
    win: 'https://jan.ai/',
    winget: 'Jan.Jan'
  },
  // Communication
  {
    id: 'zoom',
    name: 'Zoom',
    category: 'Communication',
    desc: 'Video meetings, webinars, and screen sharing client.',
    pacman: 'zoom',
    deb: 'https://zoom.us/client/latest/zoom_amd64.deb',
    win: 'https://zoom.us/client/latest/ZoomInstallerFull.exe',
    winget: 'Zoom.Zoom'
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    category: 'Communication',
    desc: 'Desktop messaging and calling client.',
    pacman: null,
    deb: null,
    win: 'https://www.whatsapp.com/download',
    winget: '9NKSQGP7F2NH'
  }
];

let selectedIds = new Set();
let activeCategory = 'all';
let activeOS = 'all';
let activePlatform = 'pacman';

// DOM Elements
const appsGrid = document.getElementById('apps-grid');
const searchInput = document.getElementById('search-input');
const searchScope = document.getElementById('search-scope');
const osScope = document.getElementById('os-scope');
const categoryTabs = document.querySelectorAll('.tab');
const queueCount = document.getElementById('queue-count');
const navUnselectAllBtn = document.getElementById('nav-unselect-all-btn');
const stickyBar = document.getElementById('sticky-bar');
const stickyCount = document.getElementById('sticky-count');
const queueDrawer = document.getElementById('queue-drawer');
const drawerOverlay = document.getElementById('drawer-overlay');
const queueList = document.getElementById('queue-list');
const cliCode = document.getElementById('cli-code');
const downloadModal = document.getElementById('download-modal');
const toast = document.getElementById('toast');

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2600);
}

function renderApps() {
  const query = searchInput.value.trim().toLowerCase();
  const scope = searchScope.value;
  const os = osScope.value;

  const filtered = APPS.filter(app => {
    const matchesTab = activeCategory === 'all' || app.category === activeCategory;
    const matchesScope = scope === 'all' || app.category === scope;
    const matchesOS = os === 'all' || Boolean(app[os]);
    const matchesQuery =
      app.name.toLowerCase().includes(query) ||
      app.desc.toLowerCase().includes(query) ||
      app.category.toLowerCase().includes(query);
    return matchesTab && matchesScope && matchesOS && matchesQuery;
  });

  appsGrid.innerHTML = filtered.length
    ? filtered
        .map(app => {
          const isSelected = selectedIds.has(app.id);
          return `
            <article class="app-card ${isSelected ? 'selected' : ''}">
              <div>
                <div class="card-top">
                  <h3 class="app-title">${app.name}</h3>
                  <span class="app-cat">${app.category}</span>
                </div>
                <p class="app-desc" style="margin-top:8px;">${app.desc}</p>
              </div>
              <div class="badges">
                ${app.pacman ? '<span class="plat-badge">pacman</span>' : ''}
                ${app.deb ? '<span class="plat-badge">.deb</span>' : ''}
                ${app.win ? '<span class="plat-badge">win</span>' : ''}
              </div>
              <div class="card-actions">
                <button class="btn-primary full-width" onclick="toggleApp('${app.id}')">
                  ${isSelected ? '✓ Selected' : '+ Add to Queue'}
                </button>
              </div>
            </article>
          `;
        })
        .join('')
    : `<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:40px 0;">No apps match your search.</p>`;
}

function toggleApp(id) {
  if (selectedIds.has(id)) {
    selectedIds.delete(id);
  } else {
    selectedIds.add(id);
  }
  updateQueueUI();
  renderApps();
}

function unselectAllApps() {
  if (!selectedIds.size) return;
  selectedIds.clear();
  updateQueueUI();
  renderApps();
  showToast('Unselected all apps.');
}

function updateQueueUI() {
  const count = selectedIds.size;
  queueCount.textContent = count;
  stickyCount.textContent = `${count} app${count === 1 ? '' : 's'} selected`;
  stickyBar.classList.toggle('hidden', count === 0);
  navUnselectAllBtn.classList.toggle('hidden', count === 0);

  const selectedApps = APPS.filter(a => selectedIds.has(a.id));

  queueList.innerHTML = selectedApps.length
    ? selectedApps
        .map(
          app => `
        <div class="queue-item">
          <span>${app.name}</span>
          <button class="btn-icon" onclick="toggleApp('${app.id}')" title="Remove">✕</button>
        </div>
      `
        )
        .join('')
    : `<p style="color:var(--text-muted);font-size:0.85rem;">Your queue is empty.</p>`;

  updateCLI(selectedApps);
}

function updateCLI(selectedApps) {
  if (!selectedApps.length) {
    cliCode.textContent = 'Select apps to generate install commands...';
    return;
  }

  if (activePlatform === 'pacman') {
    const pkgs = selectedApps.map(a => a.pacman).filter(Boolean);
    cliCode.textContent = pkgs.length
      ? `sudo pacman -S --needed ${pkgs.join(' ')}`
      : '# No pacman packages in selection';
  } else if (activePlatform === 'deb') {
    const urls = selectedApps.map(a => a.deb).filter(Boolean);
    cliCode.textContent = urls.length
      ? urls.map(u => `wget -O /tmp/app.deb "${u}"`).join(' && \\\n') +
        `\n# Or install downloaded .deb files:\nsudo apt install ~/Downloads/*.deb`
      : '# No .deb links in selection';
  } else if (activePlatform === 'win') {
    const wingets = selectedApps.map(a => a.winget).filter(Boolean);
    cliCode.textContent = wingets.length
      ? wingets.map(id => `winget install --id=${id} -e`).join(' ; ')
      : '# No winget IDs available — use direct download button below';
  }
}

function triggerSequentialDownloads() {
  const selectedApps = APPS.filter(a => selectedIds.has(a.id));
  const links = selectedApps
    .map(app => (activePlatform === 'win' ? app.win : app.deb))
    .filter(Boolean);

  if (!links.length) {
    showToast('No direct download links for this platform.');
    return;
  }

  links.forEach((url, index) => {
    setTimeout(() => {
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }, index * 900);
  });

  showToast(`Started ${links.length} download(s) sequentially.`);
}

// Event Listeners
document.getElementById('close-banner').addEventListener('click', () => {
  document.getElementById('folder-banner').classList.add('hidden');
});

searchInput.addEventListener('input', renderApps);

searchScope.addEventListener('change', () => {
  activeCategory = searchScope.value;
  categoryTabs.forEach(t =>
    t.classList.toggle('active', t.dataset.cat === activeCategory)
  );
  renderApps();
});

osScope.addEventListener('change', () => {
  activeOS = osScope.value;
  if (activeOS !== 'all') {
    activePlatform = activeOS;
    document.querySelectorAll('.plat-tab').forEach(t =>
      t.classList.toggle('active', t.dataset.plat === activePlatform)
    );
    updateQueueUI();
  }
  renderApps();
});

categoryTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    categoryTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeCategory = tab.dataset.cat;
    searchScope.value = activeCategory;
    renderApps();
  });
});

const openDrawer = () => {
  queueDrawer.classList.remove('hidden');
  drawerOverlay.classList.remove('hidden');
};
const closeDrawer = () => {
  queueDrawer.classList.add('hidden');
  drawerOverlay.classList.add('hidden');
};

document.getElementById('open-queue-btn').addEventListener('click', openDrawer);
document.getElementById('open-drawer-btn').addEventListener('click', openDrawer);
document.getElementById('close-drawer-btn').addEventListener('click', closeDrawer);
drawerOverlay.addEventListener('click', closeDrawer);

navUnselectAllBtn.addEventListener('click', unselectAllApps);
document.getElementById('clear-selection-btn').addEventListener('click', unselectAllApps);
document.getElementById('drawer-unselect-all-btn').addEventListener('click', unselectAllApps);

document.querySelectorAll('.plat-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.plat-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activePlatform = tab.dataset.plat;
    updateQueueUI();
  });
});

document.getElementById('copy-cli-btn').addEventListener('click', () => {
  navigator.clipboard.writeText(cliCode.textContent);
  showToast('Command copied to clipboard!');
});

document.getElementById('start-download-btn').addEventListener('click', () => {
  if (!selectedIds.size) return showToast('Select at least one app first.');
  downloadModal.classList.remove('hidden');
});

document.getElementById('cancel-modal-btn').addEventListener('click', () => {
  downloadModal.classList.add('hidden');
});

document.getElementById('confirm-download-btn').addEventListener('click', () => {
  downloadModal.classList.add('hidden');
  triggerSequentialDownloads();
});

// Init
renderApps();
