/* ============================================================================
   APEX MOTORS 3D — PRO MOTORSPORT DRIVER GUIDE DOLL (V3 ULTRA-DETAIL)
   Self-contained drop-in replacement for js/guide-doll.js.
   Features: Pro F1/GT helmet, quilted racing suit, HANS collar, racing gloves
   & boots, idle float/wave/blink animations, and iris + pupil eye tracking.
   ============================================================================ */

(function (global) {
  const STEPS = [
    {
      title: 'Welcome Pilot! First-Time Sign In',
      text: 'Click "Sign In / Join" above to create your account using only a Username & Password — or test Admin mode with username "sudheerreddy" and password "supra".',
      ctaLabel: 'Open Sign In',
      ctaAction: 'openAuth'
    },
    {
      title: 'Try the Top-Left Light Bulb',
      text: 'Tap the Light Bulb in the top-left corner! One click switches the showroom to Dark Mode, and clicking again returns to classic metallic Light Mode.',
      ctaLabel: 'Toggle Bulb Now',
      ctaAction: 'toggleTheme'
    },
    {
      title: '52 Real-Life Cars & 3D Studio',
      text: 'Browse all 52 Supercars, Hypercars, Formula, and Off-Road vehicles. Click "Inspect" on any car to open its 3D doors, bonnet, and engine bay!',
      ctaLabel: 'Watch Cinema Hero',
      ctaAction: 'scrollHero'
    },
    {
      title: 'Add Your Own Car',
      text: 'Once signed in, click "+ Add Car" to add your own Supercar, Hypercar, Formula, or Off-Road car with an image, HP, year, brand, and cinematic profile.',
      ctaLabel: 'Add a Car',
      ctaAction: 'openAddCar'
    }
  ];

  const DRIVER_STYLES = `
    @keyframes driverFloat {
      0%, 100% { transform: translateY(0px); }
      50%      { transform: translateY(-4px); }
    }
    @keyframes driverWave {
      0%, 100% { transform: rotate(0deg); }
      35%      { transform: rotate(-10deg); }
      65%      { transform: rotate(6deg); }
    }
    @keyframes driverBlink {
      0%, 92%, 100% { transform: scaleY(1); }
      96%           { transform: scaleY(0.08); }
    }
    #dollAvatarBtn.driver-doll-btn {
      width: 108px !important;
      height: 142px !important;
      padding: 4px !important;
      border-radius: 24px !important;
      background: radial-gradient(circle at 50% 30%, rgba(255,255,255,0.16), rgba(11,15,24,0.42)) !important;
      border: 1.5px solid rgba(212, 175, 95, 0.55) !important;
      box-shadow: 0 14px 32px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255,255,255,0.18) !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      overflow: visible !important;
      transition: transform 0.22s ease, box-shadow 0.22s ease !important;
    }
    #dollAvatarBtn.driver-doll-btn:hover {
      transform: translateY(-5px) scale(1.05) !important;
      box-shadow: 0 18px 36px rgba(212, 175, 95, 0.28) !important;
    }
    #guideDollSvg.driver-svg {
      width: 100% !important;
      height: 100% !important;
      display: block !important;
      filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.38));
    }
    #guideDollSvg .driver-body-wrap {
      animation: driverFloat 3.4s ease-in-out infinite;
    }
    #guideDollSvg .driver-wave-arm {
      transform-origin: 96px 96px;
      animation: driverWave 2.8s ease-in-out infinite;
    }
    #guideDollSvg .driver-eye-blink {
      transform-origin: 70px 49px;
      animation: driverBlink 4.2s ease-in-out infinite;
    }
  `;

  const DRIVER_SVG = `
    <svg id="guideDollSvg" class="doll-svg driver-svg" viewBox="0 0 140 185" aria-hidden="true">
      <defs>
        <radialGradient id="proHelmetGrad" cx="35%" cy="25%" r="75%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="45%" stop-color="#cbd5e1" />
          <stop offset="85%" stop-color="#64748b" />
          <stop offset="100%" stop-color="#334155" />
        </radialGradient>
        <linearGradient id="proSuitGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#334155" />
          <stop offset="50%" stop-color="#1e293b" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
        <linearGradient id="proGoldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a" />
          <stop offset="50%" stop-color="#e5b84b" />
          <stop offset="100%" stop-color="#9a6e17" />
        </linearGradient>
        <linearGradient id="proRedGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ef4444" />
          <stop offset="100%" stop-color="#991b1b" />
        </linearGradient>
        <radialGradient id="proIrisGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#60a5fa" />
          <stop offset="70%" stop-color="#2563eb" />
          <stop offset="100%" stop-color="#1e3a8a" />
        </radialGradient>
      </defs>

      <!-- Ground Shadow -->
      <ellipse cx="70" cy="175" rx="34" ry="6" fill="rgba(0,0,0,0.35)" />

      <g class="driver-body-wrap">
        <!-- Racing Boots -->
        <g>
          <path d="M 44 162 L 62 162 L 61 171 Q 51 174 40 170 Z" fill="url(#proRedGrad)" stroke="#450a0a" stroke-width="1.8" />
          <path d="M 78 162 L 96 162 L 100 170 Q 89 174 79 171 Z" fill="url(#proRedGrad)" stroke="#450a0a" stroke-width="1.8" />
          <rect x="40" y="169" width="22" height="3.5" rx="1.5" fill="#0f172a" />
          <rect x="78" y="169" width="22" height="3.5" rx="1.5" fill="#0f172a" />
        </g>

        <!-- Racing Suit Legs & Knee Pads -->
        <rect x="45" y="138" width="19" height="25" rx="5" fill="url(#proSuitGrad)" stroke="#090d16" stroke-width="2" />
        <rect x="76" y="138" width="19" height="25" rx="5" fill="url(#proSuitGrad)" stroke="#090d16" stroke-width="2" />
        <rect x="48" y="146" width="13" height="8" rx="3" fill="#475569" stroke="url(#proGoldGrad)" stroke-width="1.2" />
        <rect x="79" y="146" width="13" height="8" rx="3" fill="#475569" stroke="url(#proGoldGrad)" stroke-width="1.2" />

        <!-- Left Arm (Resting) & Racing Glove -->
        <g>
          <path d="M 41 93 L 19 116 L 27 125 L 44 106 Z" fill="url(#proSuitGrad)" stroke="#090d16" stroke-width="2" stroke-linejoin="round" />
          <rect x="16" y="114" width="14" height="14" rx="6" fill="url(#proRedGrad)" stroke="#450a0a" stroke-width="1.8" />
          <line x1="18" y1="119" x2="28" y2="119" stroke="url(#proGoldGrad)" stroke-width="1.8" />
        </g>

        <!-- Right Arm (Waving) & Racing Glove -->
        <g class="driver-wave-arm">
          <path d="M 99 93 L 122 76 L 127 86 L 97 106 Z" fill="url(#proSuitGrad)" stroke="#090d16" stroke-width="2" stroke-linejoin="round" />
          <circle cx="124" cy="79" r="8.5" fill="url(#proRedGrad)" stroke="#450a0a" stroke-width="1.8" />
          <path d="M 119 77 L 129 77" stroke="url(#proGoldGrad)" stroke-width="1.8" stroke-linecap="round" />
        </g>

        <!-- Fireproof Racing Suit Torso -->
        <path d="M 38 90 L 102 90 L 97 141 L 43 141 Z" fill="url(#proSuitGrad)" stroke="#090d16" stroke-width="2.2" stroke-linejoin="round" />

        <!-- Shoulder Epaulettes -->
        <rect x="37" y="88" width="15" height="6" rx="3" fill="url(#proRedGrad)" stroke="url(#proGoldGrad)" stroke-width="1.2" />
        <rect x="88" y="88" width="15" height="6" rx="3" fill="url(#proRedGrad)" stroke="url(#proGoldGrad)" stroke-width="1.2" />

        <!-- Vertical Suit Racing Stripes & Center Zipper -->
        <rect x="52" y="92" width="5" height="47" fill="url(#proGoldGrad)" />
        <rect x="83" y="92" width="5" height="47" fill="url(#proGoldGrad)" />
        <rect x="67" y="92" width="6" height="47" fill="url(#proRedGrad)" />
        <line x1="70" y1="92" x2="70" y2="128" stroke="#e2e8f0" stroke-width="1.3" stroke-dasharray="2.5 2" />

        <!-- Quilted Suit Stitching -->
        <line x1="45" y1="104" x2="95" y2="104" stroke="rgba(255,255,255,0.12)" stroke-width="1" />
        <line x1="44" y1="115" x2="96" y2="115" stroke="rgba(255,255,255,0.12)" stroke-width="1" />

        <!-- Chest APEX Badge -->
        <rect x="57" y="100" width="26" height="10" rx="3" fill="#0f172a" stroke="url(#proGoldGrad)" stroke-width="1.2" />
        <text x="70" y="107.2" text-anchor="middle" fill="#fef08a" font-family="Inter,sans-serif" font-size="6.2" font-weight="800" letter-spacing="0.8">APEX</text>

        <!-- Racing Belt & Metallic Buckle -->
        <rect x="42" y="125" width="56" height="8" rx="3" fill="#090d16" stroke="#475569" stroke-width="1.4" />
        <rect x="61" y="123.5" width="18" height="11" rx="2.5" fill="url(#proGoldGrad)" stroke="#78350f" stroke-width="1.2" />
        <circle cx="70" cy="129" r="2.2" fill="#0f172a" />

        <!-- HANS Collar & Fireproof Neck Gaiter -->
        <path d="M 45 84 Q 70 94 95 84 L 91 92 Q 70 100 49 92 Z" fill="#1e293b" stroke="url(#proGoldGrad)" stroke-width="1.5" />
        <rect x="50" y="81" width="40" height="7" rx="3.5" fill="url(#proRedGrad)" stroke="#450a0a" stroke-width="1.4" />

        <!-- Pro F1/GT Motorsport Helmet -->
        <circle cx="70" cy="48" r="38" fill="url(#proHelmetGrad)" stroke="url(#proGoldGrad)" stroke-width="2.6" />

        <!-- Top Aero Intake Scoop & Crimson Crown Stripe -->
        <path d="M 62 10 L 78 10 L 75 26 L 65 26 Z" fill="url(#proRedGrad)" stroke="#450a0a" stroke-width="1.2" />
        <rect x="66" y="14" width="8" height="4" rx="2" fill="#0f172a" />
        <path d="M 35 32 Q 70 21 105 32" fill="none" stroke="url(#proGoldGrad)" stroke-width="2.6" />

        <!-- Gloss Specular Reflection on Helmet Crown -->
        <ellipse cx="52" cy="24" rx="11" ry="4.5" transform="rotate(-24 52 24)" fill="rgba(255,255,255,0.55)" />

        <!-- Helmet Side Comms Pods -->
        <rect x="27" y="42" width="7" height="18" rx="3.5" fill="#1e293b" stroke="url(#proGoldGrad)" stroke-width="1.5" />
        <rect x="106" y="42" width="7" height="18" rx="3.5" fill="#1e293b" stroke="url(#proGoldGrad)" stroke-width="1.5" />

        <!-- Open Visor Viewport -->
        <rect x="37" y="33" width="66" height="31" rx="13" fill="#0b1120" stroke="url(#proGoldGrad)" stroke-width="2.2" />
        <path d="M 42 36 L 98 36" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" stroke-linecap="round" />

        <!-- Eyes (with Blink, Iris & Cursor-Tracking Pupils) -->
        <g class="driver-eye-blink">
          <ellipse cx="55" cy="48.5" rx="9.5" ry="10.5" fill="#ffffff" />
          <ellipse cx="85" cy="48.5" rx="9.5" ry="10.5" fill="#ffffff" />

          <!-- Irises -->
          <circle id="dollIrisLeft" cx="55" cy="48.5" r="6.2" fill="url(#proIrisGrad)" />
          <circle id="dollIrisRight" cx="85" cy="48.5" r="6.2" fill="url(#proIrisGrad)" />

          <!-- Pupils -->
          <circle id="dollPupilLeft" cx="55" cy="48.5" r="3.4" fill="#090d16" />
          <circle id="dollPupilRight" cx="85" cy="48.5" r="3.4" fill="#090d16" />

          <!-- Dual Glints -->
          <circle id="dollGlintLeft" cx="56.6" cy="46.8" r="1.5" fill="#ffffff" />
          <circle id="dollGlintRight" cx="86.6" cy="46.8" r="1.5" fill="#ffffff" />
        </g>

        <!-- Carbon Chin Aero Spoiler & Radio Mic -->
        <path d="M 41 71 Q 70 79 99 71" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
        <rect x="65" y="71" width="10" height="5" rx="2.5" fill="#334155" stroke="url(#proGoldGrad)" stroke-width="1.2" />
      </g>
    </svg>
  `;

  const GuideDoll = {
    currentStep: 0,
    isOpen: true,
    leftIris: null,
    rightIris: null,
    leftPupil: null,
    rightPupil: null,
    leftGlint: null,
    rightGlint: null,
    svgEl: null,
    bubbleEl: null,
    titleEl: null,
    textEl: null,
    counterEl: null,
    ctaBtn: null,
    actionCallbacks: {},

    injectDriverAvatar() {
      if (!document.getElementById('driverDollStyles')) {
        const styleEl = document.createElement('style');
        styleEl.id = 'driverDollStyles';
        styleEl.textContent = DRIVER_STYLES;
        document.head.appendChild(styleEl);
      }

      const avatarBtn = document.getElementById('dollAvatarBtn');
      if (avatarBtn) {
        avatarBtn.classList.add('driver-doll-btn');
        avatarBtn.innerHTML = DRIVER_SVG;
      }
    },

    init(callbacks) {
      this.actionCallbacks = callbacks || {};
      this.injectDriverAvatar();

      this.leftIris = document.getElementById('dollIrisLeft');
      this.rightIris = document.getElementById('dollIrisRight');
      this.leftPupil = document.getElementById('dollPupilLeft');
      this.rightPupil = document.getElementById('dollPupilRight');
      this.leftGlint = document.getElementById('dollGlintLeft');
      this.rightGlint = document.getElementById('dollGlintRight');
      this.svgEl = document.getElementById('guideDollSvg');
      this.bubbleEl = document.getElementById('dollSpeechBubble');
      this.titleEl = document.getElementById('dollBubbleTitle');
      this.textEl = document.getElementById('dollBubbleText');
      this.counterEl = document.getElementById('dollStepCounter');
      this.ctaBtn = document.getElementById('dollCtaBtn');

      const avatarBtn = document.getElementById('dollAvatarBtn');
      const prevBtn = document.getElementById('dollPrevBtn');
      const nextBtn = document.getElementById('dollNextBtn');
      const closeBtn = document.getElementById('dollCloseBubbleBtn');

      if (avatarBtn) {
        avatarBtn.addEventListener('click', () => {
          this.isOpen = !this.isOpen;
          if (this.bubbleEl) this.bubbleEl.classList.toggle('hidden', !this.isOpen);
        });
      }
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          this.isOpen = false;
          if (this.bubbleEl) this.bubbleEl.classList.add('hidden');
        });
      }
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          this.currentStep = (this.currentStep - 1 + STEPS.length) % STEPS.length;
          this.renderStep();
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          this.currentStep = (this.currentStep + 1) % STEPS.length;
          this.renderStep();
        });
      }
      if (this.ctaBtn) {
        this.ctaBtn.addEventListener('click', () => {
          const step = STEPS[this.currentStep];
          if (step && this.actionCallbacks[step.ctaAction]) {
            this.actionCallbacks[step.ctaAction]();
          }
        });
      }

      this.bindEyeTracking();
      this.renderStep();
    },

    bindEyeTracking() {
      const updateEyes = (clientX, clientY) => {
        if (!this.svgEl || !this.leftPupil || !this.rightPupil) return;
        const rect = this.svgEl.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        // Eye centers in viewBox (0..140 x 0..185): Left (55, 48.5), Right (85, 48.5)
        const eyes = [
          { iris: this.leftIris, pupil: this.leftPupil, glint: this.leftGlint, cx: 55, cy: 48.5 },
          { iris: this.rightIris, pupil: this.rightPupil, glint: this.rightGlint, cx: 85, cy: 48.5 }
        ];

        const maxOffset = 3.8;
        eyes.forEach((eye) => {
          const screenX = rect.left + (eye.cx / 140) * rect.width;
          const screenY = rect.top + (eye.cy / 185) * rect.height;
          const dx = clientX - screenX;
          const dy = clientY - screenY;
          const angle = Math.atan2(dy, dx);
          const dist = Math.min(maxOffset, Math.hypot(dx, dy) / 28);
          const ox = Math.cos(angle) * dist;
          const oy = Math.sin(angle) * dist;

          const nx = eye.cx + ox;
          const ny = eye.cy + oy;
          if (eye.iris) {
            eye.iris.setAttribute('cx', nx.toFixed(2));
            eye.iris.setAttribute('cy', ny.toFixed(2));
          }
          eye.pupil.setAttribute('cx', nx.toFixed(2));
          eye.pupil.setAttribute('cy', ny.toFixed(2));
          if (eye.glint) {
            eye.glint.setAttribute('cx', (nx + 1.6).toFixed(2));
            eye.glint.setAttribute('cy', (ny - 1.7).toFixed(2));
          }
        });
      };

      window.addEventListener('mousemove', (e) => updateEyes(e.clientX, e.clientY), { passive: true });
      window.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches[0]) {
          updateEyes(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });
    },

    renderStep() {
      const step = STEPS[this.currentStep];
      if (!step) return;
      if (this.titleEl) this.titleEl.textContent = step.title;
      if (this.textEl) this.textEl.textContent = step.text;
      if (this.counterEl) this.counterEl.textContent = `${this.currentStep + 1} / ${STEPS.length}`;
      if (this.ctaBtn) this.ctaBtn.textContent = step.ctaLabel;
    },

    say(title, message) {
      if (this.titleEl) this.titleEl.textContent = title;
      if (this.textEl) this.textEl.textContent = message;
      this.isOpen = true;
      if (this.bubbleEl) this.bubbleEl.classList.remove('hidden');
    }
  };

  global.GuideDoll = GuideDoll;
})(window);