/* ============================================================================
   APEX MOTORS 3D — MAIN APPLICATION CONTROLLER
   Manages 52+ Real-Life Cars, Light Bulb Dark/Light Mode,
   Auth (Login/SignUp/SignOut + Admin), Add Car, 360° Cinema Studio & Guide Doll
   ============================================================================ */

(function (global) {
  const STORAGE_CARS_KEY = 'apex_motors_3d_custom_cars_v1';
  const STORAGE_THEME_KEY = 'apex_motors_3d_theme_v1';

  const state = {
    cars: [],
    activeCategory: 'all',
    searchQuery: '',
    sortBy: 'default',
    isDark: false,
    heroCarId: 'hc-02',
    heroCinemaMode: true,
    heroPlaying: true,
    studioCarId: null,
    studioCinemaMode: false,
    studioPlaying: true,
    studioViewMode: '3d',
    studioAutoOrbit: false,
    authMode: 'login',
    hoveredCardId: null,
    hoverAngles: new Map(),
    hoverRafId: null
  };

  function safeGet(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function safeSet(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      // Sandbox fallback
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.textContent = message;
    container.appendChild(item);
    setTimeout(() => {
      item.style.opacity = '0';
      item.style.transform = 'translateX(16px)';
      item.style.transition = 'all 240ms ease';
      setTimeout(() => item.remove(), 260);
    }, 3200);
  }

  function loadInitialCars() {
    const customCars = safeGet(STORAGE_CARS_KEY) || [];
    state.cars = [...customCars, ...window.INITIAL_CARS_DATA];
  }

  function saveCustomCars() {
    const customOnly = state.cars.filter((c) => c.createdBy !== 'system');
    safeSet(STORAGE_CARS_KEY, customOnly);
  }

  /* ==========================================================================
     TOP-LEFT LIGHT BULB: DARK MODE / LIGHT MODE
     ========================================================================== */
  function applyTheme(isDark, announce = true) {
    state.isDark = Boolean(isDark);
    document.documentElement.setAttribute('data-theme', state.isDark ? 'dark' : 'light');
    safeSet(STORAGE_THEME_KEY, state.isDark ? 'dark' : 'light');

    const bulbLabel = document.getElementById('bulbLabelText');
    if (bulbLabel) {
      bulbLabel.textContent = state.isDark ? 'Dark • Night' : 'Light • Normal';
    }

    const statHeadlight = document.getElementById('statHeadlightMode');
    if (statHeadlight) {
      statHeadlight.textContent = state.isDark ? 'DARK MODE' : 'LIGHT MODE';
    }

    if (window.Engine3D) {
      window.Engine3D.setDarkModeWithHeadlights(state.isDark);
      attachCardImageFallbacks();
    }

    if (announce) {
      showToast(
        state.isDark
          ? 'Dark Mode ON — Midnight metallic finish active.'
          : 'Light Mode ON — Classic metallic daylight finish restored.'
      );
      if (window.GuideDoll) {
        window.GuideDoll.say(
          state.isDark ? 'Midnight Dark Mode' : 'Classic Metallic Daylight',
          state.isDark
            ? 'Midnight carbon Dark Mode is active! Click the top-left bulb again anytime to return to classic metallic Light Mode.'
            : 'Back to brushed titanium Light Mode! Click the top-left light bulb anytime to switch to Dark Mode.'
        );
      }
    }
  }

  /* ==========================================================================
     HERO CINEMATIC 3D STAGE
     ========================================================================== */
  function loadHeroCar(carId) {
    const car = state.cars.find((c) => c.id === carId) || state.cars[0];
    if (!car) return;
    state.heroCarId = car.id;

    document.getElementById('heroCategoryBadge').textContent = `${car.category.toUpperCase()} • CINEMA STAGE`;
    document.getElementById('heroTitle').textContent = `${car.brand} ${car.model}`;
    document.getElementById('heroSubtitle').textContent = `${car.paintName} • ${car.engine}`;
    document.getElementById('heroSpecHP').textContent = `${car.hp} HP`;
    document.getElementById('heroSpecSpeed').textContent = car.topSpeed;
    document.getElementById('heroSpecYear').textContent = String(car.year);
    document.getElementById('heroSpecEngine').textContent = car.category.toUpperCase();

    if (window.Engine3D && window.Engine3D.heroViewer) {
      window.Engine3D.heroViewer.loadCar(car);
      setActiveCamButton(car.cinematicProfile || 'wide');
    }
  }

  function setActiveCamButton(camMode) {
    document.querySelectorAll('.cam-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cam === camMode);
    });
  }

  /* ==========================================================================
     STATS & FILTERED 52-CAR 3D GRID
     ========================================================================== */
  function updateStatsAndCounts() {
    const total = state.cars.length;
    const supercars = state.cars.filter((c) => c.category === 'supercar').length;
    const hypercars = state.cars.filter((c) => c.category === 'hypercar').length;
    const formulas = state.cars.filter((c) => c.category === 'formula').length;
    const offroads = state.cars.filter((c) => c.category === 'offroad').length;

    const maxHP = total ? Math.max(...state.cars.map((c) => Number(c.hp) || 0)) : 0;
    const avgHP = total ? Math.round(state.cars.reduce((s, c) => s + (Number(c.hp) || 0), 0) / total) : 0;

    document.getElementById('statTotalCars').textContent = String(total);
    document.getElementById('statTopHP').textContent = `${maxHP.toLocaleString()} HP`;
    document.getElementById('statAvgHP').textContent = `${avgHP.toLocaleString()} HP`;

    document.getElementById('countAll').textContent = String(total);
    document.getElementById('countSupercar').textContent = String(supercars);
    document.getElementById('countHypercar').textContent = String(hypercars);
    document.getElementById('countFormula').textContent = String(formulas);
    document.getElementById('countOffroad').textContent = String(offroads);
  }

  function getFilteredCars() {
    let list = [...state.cars];
    if (state.activeCategory !== 'all') {
      list = list.filter((c) => c.category === state.activeCategory);
    }
    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (c) =>
          c.brand.toLowerCase().includes(q) ||
          c.model.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          String(c.year).includes(q) ||
          String(c.hp).includes(q) ||
          (c.paintName && c.paintName.toLowerCase().includes(q))
      );
    }

    if (state.sortBy === 'hp-desc') {
      list.sort((a, b) => b.hp - a.hp);
    } else if (state.sortBy === 'hp-asc') {
      list.sort((a, b) => a.hp - b.hp);
    } else if (state.sortBy === 'year-desc') {
      list.sort((a, b) => b.year - a.year);
    } else if (state.sortBy === 'brand-asc') {
      list.sort((a, b) => a.brand.localeCompare(b.brand));
    }

    return list;
  }

  function attachCardImageFallbacks() {
    document.querySelectorAll('.card-photo-img[data-car-id]').forEach((img) => {
      img.onerror = () => {
        img.onerror = null;
        const car = state.cars.find((c) => c.id === img.dataset.carId);
        if (car && window.Engine3D) {
          img.src = window.Engine3D.getFallbackUri(car);
        }
      };
    });
  }

  function renderCarsGrid() {
    const grid = document.getElementById('carsGrid');
    if (!grid) return;

    const cars = getFilteredCars();
    const isAdmin = window.AuthService && window.AuthService.isAdmin();

    if (cars.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3 style="font-size:1.1rem;font-weight:800;margin-bottom:6px;">No 3D Cars Match Your Filter</h3>
          <p style="color:var(--text-secondary);font-size:0.86rem;">Try clearing your search or switching category tabs.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = cars.map((car) => {
      const catLabel = car.category === 'offroad' ? 'Off-Road' : car.category.charAt(0).toUpperCase() + car.category.slice(1);
      const customTag = car.createdBy !== 'system' ? ` • By ${escapeHtml(car.createdBy)}` : '';
      return `
        <article class="car-card" data-car-id="${escapeHtml(car.id)}">
          <div class="car-3d-viewport" data-action="inspect" data-car-id="${escapeHtml(car.id)}">
            <img class="card-photo-img" src="${escapeHtml(car.imageUrl || '')}" alt="${escapeHtml(car.brand)} ${escapeHtml(car.model)}" loading="lazy" referrerpolicy="no-referrer" data-car-id="${escapeHtml(car.id)}" />
            <div class="card-badge-row">
              <span class="cat-pill ${escapeHtml(car.category)}">${catLabel}</span>
              <span class="badge-3d">REAL PHOTO</span>
            </div>
          </div>
          <div class="car-card-body">
            <div class="car-card-header">
              <div>
                <div class="car-brand">${escapeHtml(car.brand)}${customTag}</div>
                <h3 class="car-model">${escapeHtml(car.model)}</h3>
              </div>
              <span class="car-year">${escapeHtml(car.year)}</span>
            </div>
            <div class="car-specs-grid">
              <div class="spec-cell">
                <span class="spec-cell-k">Power</span>
                <span class="spec-cell-v">${Number(car.hp).toLocaleString()} HP</span>
              </div>
              <div class="spec-cell">
                <span class="spec-cell-k">Top Speed</span>
                <span class="spec-cell-v">${escapeHtml(car.topSpeed)}</span>
              </div>
              <div class="spec-cell">
                <span class="spec-cell-k">Cinema</span>
                <span class="spec-cell-v">${escapeHtml(car.cinematicProfile || 'orbit')}</span>
              </div>
            </div>
            <div class="car-card-footer">
              <span class="car-paint-tag">
                <span class="paint-swatch" style="background:${escapeHtml(car.paintHex)}"></span>
                ${escapeHtml(car.paintName || 'Metallic Finish')}
              </span>
              <div class="card-btn-group">
                <button class="btn-metallic" style="padding:6px 10px;font-size:0.74rem;" data-action="hero" data-car-id="${escapeHtml(car.id)}">Stage</button>
                <button class="btn-gold" style="padding:6px 11px;font-size:0.74rem;" data-action="inspect" data-car-id="${escapeHtml(car.id)}">Cinema View</button>
                ${isAdmin ? `<button class="btn-danger" style="padding:6px 8px;font-size:0.72rem;" data-action="delete" data-car-id="${escapeHtml(car.id)}" title="Admin Delete">✕</button>` : ''}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Render genuine 3D models onto all card canvases using our single shared WebGL context
    attachCardImageFallbacks();
  }

  function startHoverSpinLoop() { /* 360° rotation disabled per user request */ }

  /* ==========================================================================
     360° CINEMATIC STUDIO MODAL
     ========================================================================== */
  function openStudioModal(carId, autoCinema = false) {
    const car = state.cars.find((c) => c.id === carId);
    if (!car) return;
    state.studioCarId = car.id;

    document.getElementById('studioTitle').textContent = `${car.brand} ${car.model} (${car.year})`;
    document.getElementById('studioSpecHP').textContent = `${Number(car.hp).toLocaleString()} HP`;
    document.getElementById('studioSpecSpeed').textContent = car.topSpeed;
    document.getElementById('studioSpecYear').textContent = String(car.year);
    document.getElementById('studioSpecEngine').textContent = car.engine;

    const extraMeta = document.getElementById('studioExtraMeta');
    if (extraMeta) {
      extraMeta.textContent = car.mediaNote
        ? `Cinematic Reference Note: ${car.mediaNote} • Mode: ${car.cinematicProfile || 'orbit'}`
        : `Real-Life Vehicle Photograph • Division: ${car.category.toUpperCase()} • Paint: ${car.paintName}`;
    }

    const delBtn = document.getElementById('studioDeleteBtn');
    if (delBtn) {
      delBtn.style.display = window.AuthService && window.AuthService.isAdmin() ? 'inline-flex' : 'none';
    }

    // Paint swatches for live 3D metallic respray
    const picker = document.getElementById('studioPaintPicker');
    if (picker) {
      picker.innerHTML = window.CLASSIC_METALLIC_PAINTS.map((p) => `
        <button
          type="button"
          class="paint-dot-btn ${p.hex.toLowerCase() === (car.paintHex || '').toLowerCase() ? 'active' : ''}"
          style="background:${p.hex}"
          title="${p.name}"
          data-paint-hex="${p.hex}"
          data-paint-name="${p.name}"
        ></button>
      `).join('');
    }

    const modal = document.getElementById('studioModal');
    modal.classList.add('open');

    updateStudio3DLabels(car.category);
    syncStudioPartButtons();

    setTimeout(() => {
      if (window.Engine3D && window.Engine3D.studioViewer) {
        window.Engine3D.studioViewer.loadCar(car);
        window.Engine3D.studioViewer.setPlaying(true);
      }
      if (window.Engine3D && window.Engine3D.studio3D) {
        window.Engine3D.studio3D.loadCar(car);
        syncStudioPartButtons();
      }
      setStudioViewMode(state.studioViewMode || '3d');
      state.studioCinemaMode = Boolean(autoCinema);
      document.getElementById('studioStage').classList.toggle('cinema-playing', state.studioCinemaMode);
      document.getElementById('studioCinemaBtn').textContent = state.studioCinemaMode ? 'Exit Cinema' : '21:9 Cinema';
    }, 30);
  }

  /* ==========================================================================
     AUTHENTICATION UI (LOGIN / SIGN UP / SIGN OUT + ADMIN)
     ========================================================================== */
  function renderAuthNav() {
    const user = window.AuthService.getCurrentUser();
    const userArea = document.getElementById('navUserArea');
    const authBtn = document.getElementById('navAuthBtn');
    const adminBtn = document.getElementById('navAdminBtn');

    if (user) {
      authBtn.style.display = 'none';
      adminBtn.style.display = user.role === 'admin' ? 'inline-flex' : 'none';
      userArea.innerHTML = `
        <span class="user-pill">
          <span>${escapeHtml(user.username)}</span>
          ${user.role === 'admin' ? '<span class="role-badge">ADMIN</span>' : ''}
        </span>
        <button id="navSignOutBtn" class="btn-metallic" style="padding:8px 13px;">Sign Out</button>
      `;
      document.getElementById('navSignOutBtn').addEventListener('click', () => {
        window.AuthService.signOut();
        renderAuthNav();
        renderCarsGrid();
        showToast('Signed out successfully.');
        if (window.GuideDoll) {
          window.GuideDoll.say('Signed Out', 'You have signed out. Click "Sign In / Join" anytime to log back in or switch accounts.');
        }
      });
    } else {
      authBtn.style.display = 'inline-flex';
      adminBtn.style.display = 'none';
      userArea.innerHTML = '';
    }
  }

  function openAuthModal(mode = 'login') {
    state.authMode = mode;
    document.getElementById('authTabLogin').classList.toggle('active', mode === 'login');
    document.getElementById('authTabSignup').classList.toggle('active', mode === 'signup');
    document.getElementById('authSubmitBtn').textContent = mode === 'login' ? 'Sign In to Garage' : 'Create Account';
    document.getElementById('authError').classList.remove('visible');
    document.getElementById('authModal').classList.add('open');
    document.getElementById('authUsername').focus();
  }

  function openAddCarModal() {
    if (!window.AuthService.isLoggedIn()) {
      showToast('Please sign in first to add a new 3D car.');
      openAuthModal('login');
      return;
    }
    document.getElementById('addCarError').classList.remove('visible');
    document.getElementById('addCarModal').classList.add('open');
  }

  function openAdminModal() {
    if (!window.AuthService.isAdmin()) return;
    const users = window.AuthService.getAllUsers();
    const customCount = state.cars.filter((c) => c.createdBy !== 'system').length;
    document.getElementById('adminTotalCarsCount').textContent = String(state.cars.length);
    document.getElementById('adminCustomCarsCount').textContent = String(customCount);

    const listEl = document.getElementById('adminUsersList');
    listEl.innerHTML = users.map((u) => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:8px;background:var(--bg-input);border:1px solid var(--border-metallic);margin-bottom:8px;">
        <div>
          <strong>${escapeHtml(u.username)}</strong>
          <div style="font-size:0.72rem;color:var(--text-muted);">Registered: ${new Date(u.createdAt).toLocaleDateString()}</div>
        </div>
        <span class="role-badge">${escapeHtml(u.role)}</span>
      </div>
    `).join('');

    document.getElementById('adminModal').classList.add('open');
  }

  function deleteCarById(carId) {
    if (!window.AuthService.isAdmin()) return;
    const idx = state.cars.findIndex((c) => c.id === carId);
    if (idx === -1) return;
    const removed = state.cars.splice(idx, 1)[0];
    saveCustomCars();
    updateStatsAndCounts();
    renderCarsGrid();
    if (state.heroCarId === carId && state.cars.length > 0) {
      loadHeroCar(state.cars[0].id);
    }
    document.getElementById('studioModal').classList.remove('open');
    showToast(`Admin removed ${removed.brand} ${removed.model}.`);
  }

  function updateStudio3DLabels(category) {
    const lDoor = document.getElementById('partBtnLeftDoor');
    const rDoor = document.getElementById('partBtnRightDoor');
    const bonnet = document.getElementById('partBtnBonnet');
    const eng = document.getElementById('partBtnEngine');
    const wing = document.getElementById('partBtnWing');
    if (!lDoor) return;

    if (category === 'formula') {
      lDoor.textContent = 'Cockpit Halo';
      rDoor.style.display = 'none';
      bonnet.textContent = 'Front Nosecone';
      eng.textContent = 'Engine Cowl';
      wing.textContent = 'Rear DRS Wing';
    } else if (category === 'offroad') {
      lDoor.textContent = 'Left Doors';
      rDoor.style.display = 'inline-flex';
      rDoor.textContent = 'Right Doors';
      bonnet.textContent = 'Front Bonnet';
      eng.textContent = 'Rear Tailgate';
      wing.textContent = 'Roof Rack';
    } else {
      lDoor.textContent = 'Left Scissor Door';
      rDoor.style.display = 'inline-flex';
      rDoor.textContent = 'Right Scissor Door';
      bonnet.textContent = 'Front Bonnet';
      eng.textContent = 'Engine Bay';
      wing.textContent = 'Active Rear Wing';
    }
  }

  function syncStudioPartButtons() {
    const s3d = window.Engine3D && window.Engine3D.studio3D;
    document.querySelectorAll('.studio-part-btn').forEach((btn) => {
      const part = btn.dataset.part;
      const isOpen = s3d && s3d.partState[part] ? s3d.partState[part].open : false;
      btn.classList.toggle('open', Boolean(isOpen));
    });
  }

  function setStudioViewMode(mode) {
    state.studioViewMode = mode === 'photo' ? 'photo' : '3d';
    const is3d = state.studioViewMode === '3d';
    const c3d = document.getElementById('studio3DCanvas');
    const img = document.getElementById('studioPhotoImg');
    const ctrl = document.getElementById('studio3DControls');
    const modeBtn = document.getElementById('studioViewModeBtn');
    const playBtn = document.getElementById('studioPlayBtn');

    if (c3d) c3d.style.display = is3d ? 'block' : 'none';
    if (img) img.style.display = is3d ? 'none' : 'block';
    if (ctrl) ctrl.style.display = is3d ? 'flex' : 'none';
    if (modeBtn) modeBtn.textContent = is3d ? 'View: Ultra-HD 3D' : 'View: Real Photo';
    if (playBtn) {
      playBtn.textContent = is3d
        ? `Auto Orbit: ${state.studioAutoOrbit ? 'ON' : 'OFF'}`
        : (state.studioPlaying ? 'Pause' : 'Play');
    }
    if (is3d && window.Engine3D && window.Engine3D.studio3D) {
      window.Engine3D.studio3D.resize();
    }
  }

  /* ==========================================================================
     EVENT BINDINGS & INITIALIZATION
     ========================================================================== */
  function bindEvents() {
    // Top-left Light Bulb Toggle
    document.getElementById('themeBulbBtn').addEventListener('click', () => {
      applyTheme(!state.isDark, true);
    });

    // Navigation
    document.getElementById('navAuthBtn').addEventListener('click', () => openAuthModal('login'));
    document.getElementById('navAddCarBtn').addEventListener('click', openAddCarModal);
    document.getElementById('navAdminBtn').addEventListener('click', openAdminModal);
    document.getElementById('navShowroomBtn').addEventListener('click', () => {
      document.getElementById('showroomSection').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('navHomeBtn').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Hero Controls
    document.querySelectorAll('.cam-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.cam;
        setActiveCamButton(mode);
        if (window.Engine3D && window.Engine3D.heroViewer) {
          window.Engine3D.heroViewer.setCameraMode(mode);
        }
      });
    });

    document.getElementById('heroCinemaToggleBtn').addEventListener('click', () => {
      state.heroCinemaMode = !state.heroCinemaMode;
      document.getElementById('heroFrame').classList.toggle('cinema-active', state.heroCinemaMode);
      document.getElementById('heroCinemaToggleBtn').textContent = state.heroCinemaMode ? '21:9 Cinema: ON' : '21:9 Cinema: OFF';
    });

    document.getElementById('heroPlayToggleBtn').addEventListener('click', () => {
      state.heroPlaying = !state.heroPlaying;
      if (window.Engine3D && window.Engine3D.heroViewer) {
        window.Engine3D.heroViewer.setPlaying(state.heroPlaying);
      }
      document.getElementById('heroPlayToggleBtn').textContent = state.heroPlaying ? 'Pause Reel' : 'Play Reel';
    });

    document.getElementById('heroInspectBtn').addEventListener('click', () => {
      openStudioModal(state.heroCarId, true);
    });

    // Category Tabs
    document.querySelectorAll('.cat-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.cat-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        state.activeCategory = tab.dataset.cat;
        renderCarsGrid();
      });
    });

    // Search & Sort
    document.getElementById('searchInput').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderCarsGrid();
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderCarsGrid();
    });

    // Grid Delegation (Click & Hover 3D Spin)
    const grid = document.getElementById('carsGrid');
    grid.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const action = target.dataset.action;
      const carId = target.dataset.carId;
      if (action === 'inspect') {
        openStudioModal(carId, true);
      } else if (action === 'hero') {
        loadHeroCar(carId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showToast('Loaded 3D model onto the Cinematic Hero Stage.');
      } else if (action === 'delete') {
        deleteCarById(carId);
      }
    });

    grid.addEventListener('pointerover', (e) => {
      const card = e.target.closest('.car-card');
      if (card) state.hoveredCardId = card.dataset.carId;
    });
    grid.addEventListener('pointerout', (e) => {
      const card = e.target.closest('.car-card');
      if (card && !card.contains(e.relatedTarget)) {
        if (state.hoveredCardId === card.dataset.carId) {
          state.hoveredCardId = null;
        }
      }
    });

    // Auth Modal Events
    document.getElementById('authCloseBtn').addEventListener('click', () => {
      document.getElementById('authModal').classList.remove('open');
    });
    document.getElementById('authTabLogin').addEventListener('click', () => openAuthModal('login'));
    document.getElementById('authTabSignup').addEventListener('click', () => openAuthModal('signup'));
    document.getElementById('quickAdminFillBtn').addEventListener('click', () => {
      openAuthModal('login');
      document.getElementById('authUsername').value = 'sudheerreddy';
      document.getElementById('authPassword').value = 'supra';
    });

    document.getElementById('authForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('authUsername').value;
      const password = document.getElementById('authPassword').value;
      const errBox = document.getElementById('authError');

      const res = state.authMode === 'login'
        ? window.AuthService.login(username, password)
        : window.AuthService.signUp(username, password);

      if (!res.ok) {
        errBox.textContent = res.error;
        errBox.classList.add('visible');
        return;
      }

      errBox.classList.remove('visible');
      document.getElementById('authModal').classList.remove('open');
      document.getElementById('authForm').reset();
      renderAuthNav();
      renderCarsGrid();
      showToast(`Welcome, ${res.user.username}!${res.user.role === 'admin' ? ' (Admin Access Active)' : ''}`);
      if (window.GuideDoll) {
        window.GuideDoll.say(
          `Welcome, ${res.user.username}!`,
          res.user.role === 'admin'
            ? 'Admin privileges unlocked! You can now add new 3D cars, inspect registered accounts, and moderate any model in the showroom.'
            : 'You are signed in! Click "+ Add Car" to add your own machine, or tap the top-left Light Bulb to switch between Dark and Light Mode.'
        );
      }
    });

    // Add Car Modal Events
    document.getElementById('addCarCloseBtn').addEventListener('click', () => {
      document.getElementById('addCarModal').classList.remove('open');
    });

    document.getElementById('addCarForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const brand = document.getElementById('carBrandInput').value.trim();
      const model = document.getElementById('carModelInput').value.trim();
      const year = parseInt(document.getElementById('carYearInput').value, 10);
      const hp = parseInt(document.getElementById('carHpInput').value, 10);
      const category = document.getElementById('carCategoryInput').value;
      const engine = document.getElementById('carEngineInput').value.trim() || 'Twin-Turbo Performance Powertrain';
      const topSpeed = document.getElementById('carTopSpeedInput').value.trim() || '340 km/h';
      const paintHex = document.getElementById('carPaintInput').value;
      const chassisVariant = document.getElementById('carChassisInput').value;
      const cinematicProfile = document.getElementById('carCinemaProfileInput').value;
      const imageUrlInput = document.getElementById('carMediaRefInput').value.trim();
      const fileInput = document.getElementById('carImageFileInput');
      const errBox = document.getElementById('addCarError');

      if (!brand || !model || isNaN(year) || year < 1950 || year > 2030 || isNaN(hp) || hp < 50) {
        errBox.textContent = 'Please provide valid Brand, Model, Year (1950–2030), and Horsepower (50+ HP).';
        errBox.classList.add('visible');
        return;
      }

      const finalizeAddCar = (resolvedImageUrl) => {
        const paintObj = window.CLASSIC_METALLIC_PAINTS.find((p) => p.hex.toLowerCase() === paintHex.toLowerCase());
        const user = window.AuthService.getCurrentUser();
        const newCar = {
          id: 'custom-' + Date.now(),
          brand,
          model,
          year,
          hp,
          category,
          engine,
          topSpeed,
          paintName: paintObj ? paintObj.name : 'Custom Metallic',
          paintHex,
          accentHex: '#c8a962',
          chassisVariant,
          cinematicProfile,
          imageUrl: resolvedImageUrl || '',
          createdBy: user ? user.username : 'member'
        };

        state.cars.unshift(newCar);
        saveCustomCars();
        updateStatsAndCounts();
        renderCarsGrid();
        loadHeroCar(newCar.id);

        document.getElementById('addCarModal').classList.remove('open');
        document.getElementById('addCarForm').reset();
        showToast(`Added ${brand} ${model} (${hp} HP) to the showroom!`);
        openStudioModal(newCar.id, true);
      };

      if (fileInput && fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = () => finalizeAddCar(reader.result);
        reader.onerror = () => finalizeAddCar(imageUrlInput);
        reader.readAsDataURL(fileInput.files[0]);
      } else {
        finalizeAddCar(imageUrlInput);
      }
    });

    // Studio Modal Events
    document.getElementById('studioCloseBtn').addEventListener('click', () => {
      document.getElementById('studioModal').classList.remove('open');
    });

    document.getElementById('studioCinemaBtn').addEventListener('click', () => {
      state.studioCinemaMode = !state.studioCinemaMode;
      document.getElementById('studioStage').classList.toggle('cinema-playing', state.studioCinemaMode);
      document.getElementById('studioCinemaBtn').textContent = state.studioCinemaMode ? 'Exit Cinema' : '21:9 Cinema';
    });

    document.getElementById('studioViewModeBtn').addEventListener('click', () => {
      setStudioViewMode(state.studioViewMode === '3d' ? 'photo' : '3d');
    });

    document.getElementById('studioPlayBtn').addEventListener('click', () => {
      if (state.studioViewMode === '3d') {
        state.studioAutoOrbit = !state.studioAutoOrbit;
        if (window.Engine3D && window.Engine3D.studio3D) {
          window.Engine3D.studio3D.setAutoOrbit(state.studioAutoOrbit);
        }
        document.getElementById('studioPlayBtn').textContent = `Auto Orbit: ${state.studioAutoOrbit ? 'ON' : 'OFF'}`;
      } else {
        state.studioPlaying = !state.studioPlaying;
        if (window.Engine3D && window.Engine3D.studioViewer) {
          window.Engine3D.studioViewer.setPlaying(state.studioPlaying);
        }
        document.getElementById('studioPlayBtn').textContent = state.studioPlaying ? 'Pause' : 'Play';
      }
    });

    document.querySelectorAll('.studio-part-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!window.Engine3D || !window.Engine3D.studio3D) return;
        const next = window.Engine3D.studio3D.togglePart(btn.dataset.part);
        syncStudioPartButtons();
        showToast(`${btn.textContent.trim()}: ${next ? 'OPEN' : 'CLOSED'}`);
      });
    });

    document.getElementById('studioOpenAllBtn').addEventListener('click', () => {
      if (!window.Engine3D || !window.Engine3D.studio3D) return;
      window.Engine3D.studio3D.setAllParts(true);
      syncStudioPartButtons();
      showToast('Opened all doors, bonnet, engine bay & wing');
    });

    document.getElementById('studioCloseAllBtn').addEventListener('click', () => {
      if (!window.Engine3D || !window.Engine3D.studio3D) return;
      window.Engine3D.studio3D.setAllParts(false);
      syncStudioPartButtons();
      showToast('Closed all body panels');
    });

    document.querySelectorAll('.studio-cam-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.studio-cam-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (window.Engine3D && window.Engine3D.studio3D) {
          window.Engine3D.studio3D.setCameraPreset(btn.dataset.studioCam);
        }
      });
    });

    document.getElementById('studioHeadlightBtn').addEventListener('click', () => {
      applyTheme(!state.isDark, true);
    });

    document.getElementById('studioDeleteBtn').addEventListener('click', () => {
      if (state.studioCarId) deleteCarById(state.studioCarId);
    });

    document.getElementById('studioPaintPicker').addEventListener('click', (e) => {
      const btn = e.target.closest('.paint-dot-btn');
      if (!btn || !state.studioCarId) return;
      const car = state.cars.find((c) => c.id === state.studioCarId);
      if (!car) return;
      car.paintHex = btn.dataset.paintHex;
      car.paintName = btn.dataset.paintName;
      saveCustomCars();
      document.querySelectorAll('.paint-dot-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (window.Engine3D && window.Engine3D.studioViewer) {
        window.Engine3D.studioViewer.loadCar(car);
      }
      if (window.Engine3D && window.Engine3D.studio3D) {
        window.Engine3D.studio3D.setPaint(car.paintHex);
      }
      if (state.heroCarId === car.id) loadHeroCar(car.id);
      renderCarsGrid();
      showToast(`Repainted ${car.brand} ${car.model} in ${car.paintName}`);
    });

    // Admin Modal Events
    document.getElementById('adminCloseBtn').addEventListener('click', () => {
      document.getElementById('adminModal').classList.remove('open');
    });

    // Backdrop clicks close modals
    ['authModal', 'addCarModal', 'studioModal', 'adminModal'].forEach((id) => {
      const modal = document.getElementById(id);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
      });
    });
  }

  function populatePaintSelect() {
    const select = document.getElementById('carPaintInput');
    if (!select) return;
    select.innerHTML = window.CLASSIC_METALLIC_PAINTS.map(
      (p) => `<option value="${p.hex}">${p.name}</option>`
    ).join('');
  }

  window.addEventListener('DOMContentLoaded', () => {
    loadInitialCars();
    populatePaintSelect();

    const savedTheme = safeGet(STORAGE_THEME_KEY);
    state.isDark = savedTheme === 'dark';

    const heroCanvas = document.getElementById('heroPhotoImg');
    const studioCanvas = document.getElementById('studioPhotoImg');
    const studio3DCanvas = document.getElementById('studio3DCanvas');
    if (window.Engine3D && heroCanvas && studioCanvas) {
      window.Engine3D.init(heroCanvas, studioCanvas, studio3DCanvas);
      if (window.Engine3D.studio3D) {
        window.Engine3D.studio3D.onPartToggle = () => syncStudioPartButtons();
      }
    }

    bindEvents();
    applyTheme(state.isDark, false);
    renderAuthNav();
    updateStatsAndCounts();
    loadHeroCar(state.heroCarId);
    renderCarsGrid();
    startHoverSpinLoop();

    if (window.GuideDoll) {
      window.GuideDoll.init({
        openAuth: () => openAuthModal('login'),
        toggleTheme: () => applyTheme(!state.isDark, true),
        scrollHero: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
        openAddCar: () => openAddCarModal()
      });
    }
  });
})(window);
