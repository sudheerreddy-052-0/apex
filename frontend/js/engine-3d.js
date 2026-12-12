/* ============================================================================
   APEX MOTORS — REAL-LIFE PHOTO CINEMA + ULTRA-HD ARTICULATED 3D STUDIO
   Supports:
   1. PhotoCinemaViewer for Hero & Real-Photo mode (no 360° photo spin, no headlights)
   2. ArticulatedCarStudio3D for all 52+ cars (Supercars, Hypercars, Formula, Off-Road)
      with upward-opening scissor doors, front bonnet, engine bay, and active rear wing.
   ============================================================================ */

(function (global) {
  let darkModeActive = false;

  function buildFallbackDataUri(car) {
    const label = `${car.brand || 'Car'} ${car.model || ''}`.replace(/[<>&"]/g, '');
    const bg = car.paintHex || '#2c3342';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg}"/>
          <stop offset="100%" stop-color="#111622"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#g)"/>
      <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#f3f5f8" font-family="Inter,sans-serif" font-size="32" font-weight="800">${label}</text>
      <text x="50%" y="59%" dominant-baseline="middle" text-anchor="middle" fill="#d9b563" font-family="Inter,sans-serif" font-size="18" font-weight="600">${car.hp || ''} HP • ${car.year || ''}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  class PhotoCinemaViewer {
    constructor(imgEl, wrapEl) {
      this.img = imgEl;
      this.wrap = wrapEl;
      this.mode = 'wide';
      this.playing = true;
    }

    loadCar(car) {
      if (!this.img || !car) return;
      this.img.onerror = () => {
        this.img.onerror = null;
        this.img.src = buildFallbackDataUri(car);
      };
      this.img.alt = `${car.brand} ${car.model} (${car.year})`;
      this.img.src = car.imageUrl || buildFallbackDataUri(car);
      this.setCameraMode(car.cinematicProfile || 'wide');
    }

    setCameraMode(mode) {
      this.mode = mode || 'wide';
      if (!this.img) return;
      this.img.classList.remove('cinema-mode-wide', 'cinema-mode-zoom', 'cinema-mode-pan', 'cinema-mode-spotlight');
      this.img.classList.add(`cinema-mode-${this.mode}`);
    }

    setPlaying(isPlaying) {
      this.playing = Boolean(isPlaying);
      if (!this.img) return;
      this.img.classList.toggle('cinema-paused', !this.playing);
    }

    setTheme() {
      // Headlight overlay removed per user request
    }
  }

  /* ==========================================================================
     ULTRA-HD ARTICULATED 3D STUDIO (THREE.JS r128)
     ========================================================================== */
  class ArticulatedCarStudio3D {
    constructor(canvas) {
      this.canvas = canvas;
      this.initialized = false;
      this.autoOrbit = false;
      this.isDragging = false;
      this.dragMoved = false;
      this.prevPointer = { x: 0, y: 0 };
      this.currentCategory = 'supercar';
      this.onPartToggle = null;

      this.partState = {
        leftDoor: { open: false, progress: 0 },
        rightDoor: { open: false, progress: 0 },
        bonnet: { open: false, progress: 0 },
        engineCover: { open: false, progress: 0 },
        rearWing: { open: false, progress: 0 }
      };

      this.camTarget = { theta: 0.68, phi: 1.18, radius: 6.1, lookY: 0.62, lookZ: 0 };
      this.camCurrent = { ...this.camTarget };
      this.camPresets = {
        hero:    { theta: 0.68,  phi: 1.18, radius: 6.1, lookY: 0.62, lookZ: 0.0 },
        engine:  { theta: 2.65,  phi: 0.92, radius: 3.4, lookY: 0.72, lookZ: -1.45 },
        cockpit: { theta: -1.05, phi: 1.05, radius: 3.2, lookY: 0.72, lookZ: 0.25 },
        front:   { theta: 0.28,  phi: 1.02, radius: 3.7, lookY: 0.56, lookZ: 1.45 }
      };
    }

    ensureInit() {
      if (this.initialized || !this.canvas || typeof THREE === 'undefined') return;
      this.initialized = true;

      const renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 4));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.24;
      renderer.physicallyCorrectLights = true;
      this.renderer = renderer;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(darkModeActive ? 0x0b0e14 : 0xdde3ec);
      scene.fog = new THREE.FogExp2(darkModeActive ? 0x0b0e14 : 0xdde3ec, 0.015);
      this.scene = scene;

      const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.08, 150);
      this.camera = camera;

      // Studio reflection environment
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0x0e131e);
      const sb1 = new THREE.Mesh(new THREE.PlaneGeometry(14, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
      sb1.position.set(0, 8, 0); sb1.rotation.x = Math.PI / 2; envScene.add(sb1);
      const sb2 = new THREE.Mesh(new THREE.PlaneGeometry(18, 2.5), new THREE.MeshBasicMaterial({ color: 0xffe8c2, side: THREE.DoubleSide }));
      sb2.position.set(9, 4.5, 0); sb2.rotation.y = -Math.PI / 2; envScene.add(sb2);
      const sb3 = new THREE.Mesh(new THREE.PlaneGeometry(18, 2.5), new THREE.MeshBasicMaterial({ color: 0xaad4ff, side: THREE.DoubleSide }));
      sb3.position.set(-9, 4.5, 0); sb3.rotation.y = Math.PI / 2; envScene.add(sb3);
      scene.environment = pmrem.fromScene(envScene, 0.035).texture;
      pmrem.dispose();

      // Procedural high-res textures
      this.textures = this.createTextures();

      // Lights
      scene.add(new THREE.HemisphereLight(0xf6f9ff, 0x1a202c, 1.3));
      const keyLight = new THREE.DirectionalLight(0xfff6e8, 3.2);
      keyLight.position.set(7.5, 11.5, 7.5);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(2048, 2048);
      const d = 5.5;
      keyLight.shadow.camera.left = -d; keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d; keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0003;
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x9ec5ff, 2.0);
      rimLight.position.set(-7.5, 6.5, -7.5);
      scene.add(rimLight);

      const frontFill = new THREE.DirectionalLight(0xffffff, 1.4);
      frontFill.position.set(0, 3.2, 8.5);
      scene.add(frontFill);

      this.engineBayLight = new THREE.PointLight(0xfff0cc, 0, 3.2);
      this.engineBayLight.position.set(0, 1.25, -1.42);
      scene.add(this.engineBayLight);

      this.frunkLight = new THREE.PointLight(0xeef6ff, 0, 2.8);
      this.frunkLight.position.set(0, 1.05, 1.66);
      scene.add(this.frunkLight);

      // Floor & Turntable
      this.floorMat = new THREE.MeshStandardMaterial({
        color: darkModeActive ? 0x151a26 : 0xcbd3df,
        map: this.textures.floor,
        roughness: 0.34,
        metalness: 0.42
      });
      const floor = new THREE.Mesh(new THREE.CylinderGeometry(18, 18, 0.12, 96), this.floorMat);
      floor.position.y = -0.06;
      floor.receiveShadow = true;
      scene.add(floor);

      const ringMat = new THREE.MeshStandardMaterial({ color: 0xd4af5f, roughness: 0.18, metalness: 0.96 });
      const ringOuter = new THREE.Mesh(new THREE.RingGeometry(3.48, 3.55, 128), ringMat);
      ringOuter.rotation.x = -Math.PI / 2; ringOuter.position.y = 0.004; scene.add(ringOuter);

      // Materials
      this.mats = {
        paint: new THREE.MeshPhysicalMaterial({
          color: new THREE.Color('#d96216'),
          metalness: 0.78,
          roughness: 0.14,
          clearcoat: 1.0,
          clearcoatRoughness: 0.04,
          envMapIntensity: 1.5,
          bumpMap: this.textures.flake,
          bumpScale: 0.0014
        }),
        carbon: new THREE.MeshPhysicalMaterial({
          color: 0x1a1e28,
          map: this.textures.carbon,
          metalness: 0.40,
          roughness: 0.28,
          clearcoat: 0.85,
          clearcoatRoughness: 0.14,
          envMapIntensity: 1.3
        }),
        interior: new THREE.MeshStandardMaterial({ color: 0x1c202a, metalness: 0.12, roughness: 0.78 }),
        alcantara: new THREE.MeshStandardMaterial({ color: 0x252a35, metalness: 0.05, roughness: 0.92 }),
        accent: new THREE.MeshStandardMaterial({ color: 0xd96216, metalness: 0.45, roughness: 0.35 }),
        glass: new THREE.MeshPhysicalMaterial({
          color: 0x0c1420, metalness: 0.1, roughness: 0.03,
          transparent: true, opacity: 0.44, clearcoat: 1.0, clearcoatRoughness: 0.03, envMapIntensity: 1.6
        }),
        chrome: new THREE.MeshStandardMaterial({ color: 0xe4e9f2, metalness: 0.98, roughness: 0.08, envMapIntensity: 1.6 }),
        gold: new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.94, roughness: 0.20, envMapIntensity: 1.4 }),
        orange: new THREE.MeshStandardMaterial({ color: 0xff6b00, metalness: 0.22, roughness: 0.38 }),
        drl: new THREE.MeshBasicMaterial({ color: 0xfff6dd }),
        tail: new THREE.MeshBasicMaterial({ color: 0xff2222 })
      };

      this.carRoot = new THREE.Group();
      scene.add(this.carRoot);

      this.bindPointer();
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.animate();
    }

    createTextures() {
      const c1 = document.createElement('canvas'); c1.width = 512; c1.height = 512;
      const g1 = c1.getContext('2d');
      g1.fillStyle = '#141720'; g1.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y += 8) {
        for (let x = 0; x < 512; x += 8) {
          g1.fillStyle = ((x + y) / 8) % 2 === 0 ? '#242a38' : '#0f121a';
          g1.fillRect(x, y, 7, 7);
        }
      }
      const carbon = new THREE.CanvasTexture(c1);
      carbon.wrapS = carbon.wrapT = THREE.RepeatWrapping; carbon.repeat.set(18, 18);

      const c2 = document.createElement('canvas'); c2.width = 512; c2.height = 512;
      const g2 = c2.getContext('2d');
      const img = g2.createImageData(512, 512);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = 120 + Math.floor(Math.random() * 24);
        img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v; img.data[i + 3] = 255;
      }
      g2.putImageData(img, 0, 0);
      const flake = new THREE.CanvasTexture(c2);
      flake.wrapS = flake.wrapT = THREE.RepeatWrapping; flake.repeat.set(12, 12);

      const c3 = document.createElement('canvas'); c3.width = 512; c3.height = 512;
      const g3 = c3.getContext('2d');
      const grad = g3.createRadialGradient(256, 256, 70, 256, 256, 240);
      grad.addColorStop(0, '#3a404d'); grad.addColorStop(0.45, '#a8b0bd'); grad.addColorStop(1, '#374151');
      g3.fillStyle = grad; g3.fillRect(0, 0, 512, 512);
      g3.fillStyle = '#11151d';
      for (let a = 0; a < 24; a++) {
        const ang = (a / 24) * Math.PI * 2;
        for (let r = 115; r <= 215; r += 24) {
          g3.beginPath(); g3.arc(256 + Math.cos(ang) * r, 256 + Math.sin(ang) * r, 4.2, 0, Math.PI * 2); g3.fill();
        }
      }
      const rotor = new THREE.CanvasTexture(c3);

      const c4 = document.createElement('canvas'); c4.width = 512; c4.height = 512;
      const g4 = c4.getContext('2d');
      g4.fillStyle = '#121622'; g4.fillRect(0, 0, 512, 512);
      g4.strokeStyle = 'rgba(212, 175, 95, 0.09)'; g4.lineWidth = 2;
      for (let i = 0; i <= 512; i += 32) {
        g4.beginPath(); g4.moveTo(i, 0); g4.lineTo(i, 512); g4.stroke();
        g4.beginPath(); g4.moveTo(0, i); g4.lineTo(512, i); g4.stroke();
      }
      const floor = new THREE.CanvasTexture(c4);
      floor.wrapS = floor.wrapT = THREE.RepeatWrapping; floor.repeat.set(5, 5);

      return { carbon, flake, rotor, floor };
    }

    createExtrudedPart(points, depth, bevelSize, mat) {
      const shape = new THREE.Shape();
      shape.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth, bevelEnabled: true, bevelThickness: bevelSize, bevelSize, bevelSegments: 5, curveSegments: 20
      });
      geo.center();
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = true; m.receiveShadow = true;
      return m;
    }

    addWheel(x, z, scaleR, width, offroad) {
      const wGroup = new THREE.Group();
      wGroup.position.set(x, scaleR, z);
      const sideSign = x > 0 ? 1 : -1;

      const tire = new THREE.Mesh(
        new THREE.CylinderGeometry(scaleR, scaleR, width, 64),
        new THREE.MeshStandardMaterial({ color: 0x13161c, roughness: offroad ? 0.92 : 0.84, metalness: 0.08 })
      );
      tire.rotation.z = Math.PI / 2; tire.castShadow = true; wGroup.add(tire);

      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(scaleR * 0.70, scaleR * 0.70, width + 0.005, 64, 1, true),
        new THREE.MeshStandardMaterial({ color: 0x222630, metalness: 0.88, roughness: 0.20, side: THREE.DoubleSide })
      );
      barrel.rotation.z = Math.PI / 2; wGroup.add(barrel);

      const brakeDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(scaleR * 0.54, scaleR * 0.54, 0.035, 48),
        new THREE.MeshStandardMaterial({ map: this.textures.rotor, metalness: 0.84, roughness: 0.26 })
      );
      brakeDisc.rotation.z = Math.PI / 2; brakeDisc.position.x = sideSign * 0.03; wGroup.add(brakeDisc);

      const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.16, 0.12), this.mats.accent);
      caliper.position.set(sideSign * 0.03, 0.05, -scaleR * 0.36); wGroup.add(caliper);

      for (let s = 0; s < 10; s++) {
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.022, scaleR * 0.66, 0.026), this.mats.chrome);
        const ang = (s / 10) * Math.PI * 2;
        spoke.position.set(sideSign * (width * 0.44), Math.cos(ang) * scaleR * 0.33, Math.sin(ang) * scaleR * 0.33);
        spoke.rotation.x = ang; wGroup.add(spoke);
      }

      const centerNut = new THREE.Mesh(new THREE.CylinderGeometry(scaleR * 0.13, scaleR * 0.13, 0.04, 16), this.mats.gold);
      centerNut.rotation.z = Math.PI / 2; centerNut.position.x = sideSign * (width * 0.47); wGroup.add(centerNut);

      this.carRoot.add(wGroup);
    }

    buildCar(category) {
      while (this.carRoot.children.length > 0) this.carRoot.remove(this.carRoot.children[0]);
      this.clickableGroups = [];
      this.pivots = {};
      this.currentCategory = category || 'supercar';

      const tag = (obj, partKey) => {
        obj.traverse((c) => {
          if (c.isMesh) { c.userData.partKey = partKey; c.castShadow = true; c.receiveShadow = true; }
        });
        this.clickableGroups.push(obj);
      };

      if (category === 'formula') {
        this.buildFormulaChassis(tag);
      } else if (category === 'offroad') {
        this.buildOffroadChassis(tag);
      } else {
        this.buildExoticChassis(tag, category === 'hypercar');
      }
    }

    buildExoticChassis(tag, isHyper) {
      const m = this.mats;
      const chassisBase = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.18, 4.74), m.carbon);
      chassisBase.position.set(0, 0.23, 0);
      chassisBase.castShadow = true; chassisBase.receiveShadow = true;
      this.carRoot.add(chassisBase);

      const frontSplitter = this.createExtrudedPart([[-1.02, -0.24], [1.02, -0.24], [0.92, 0.34], [-0.92, 0.34]], 0.04, 0.015, m.carbon);
      frontSplitter.rotation.x = Math.PI / 2; frontSplitter.position.set(0, 0.14, 2.24); this.carRoot.add(frontSplitter);

      [-0.99, 0.99].forEach((x) => {
        const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.075, 2.38), m.carbon);
        skirt.position.set(x, 0.15, 0); this.carRoot.add(skirt);
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.38), m.accent);
        blade.position.set(x > 0 ? 1.04 : -1.04, 0.21, -0.95); this.carRoot.add(blade);
      });

      const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.16, 0.48), m.carbon);
      diffuser.position.set(0, 0.20, -2.26); this.carRoot.add(diffuser);
      for (let i = -3; i <= 3; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.22, 0.50), m.carbon);
        fin.position.set(i * 0.26, 0.20, -2.28); this.carRoot.add(fin);
      }

      [-0.22, 0.22].forEach((x) => {
        const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.20, 6), m.chrome);
        ex.rotation.x = Math.PI / 2; ex.position.set(x, 0.66, -2.38); this.carRoot.add(ex);
      });

      [-0.84, 0.84].forEach((x) => {
        const fender = this.createExtrudedPart([[-0.72, -0.14], [0.68, -0.18], [0.62, 0.05], [0.15, 0.18], [-0.68, 0.18]], 0.32, 0.032, m.paint);
        fender.rotation.y = Math.PI / 2; fender.position.set(x, 0.52, 1.66); this.carRoot.add(fender);

        const haunch = this.createExtrudedPart([[-0.88, -0.18], [0.88, -0.18], [0.85, 0.24], [0.15, 0.30], [-0.82, 0.16]], 0.38, 0.035, m.paint);
        haunch.rotation.y = Math.PI / 2; haunch.position.set(x, 0.58, -1.48); this.carRoot.add(haunch);

        const intake = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.34, 0.58), m.carbon);
        intake.position.set(x > 0 ? 1.00 : -1.00, 0.56, -0.78); this.carRoot.add(intake);
      });

      const bumper = this.createExtrudedPart([[-0.98, -0.12], [0.98, -0.12], [0.86, 0.20], [-0.86, 0.20]], 0.34, 0.03, m.paint);
      bumper.rotation.x = Math.PI / 2; bumper.position.set(0, 0.33, 2.27); this.carRoot.add(bumper);

      [-0.76, 0.76].forEach((x) => {
        const drl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.028, 0.04), m.drl);
        drl.position.set(x, 0.44, 2.47); this.carRoot.add(drl);
        const tail = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.036, 0.04), m.tail);
        tail.position.set(x * 0.94, 0.67, -2.43); this.carRoot.add(tail);
      });

      const roof = this.createExtrudedPart([[-0.64, -0.68], [0.64, -0.68], [0.58, 0.68], [-0.58, 0.68]], 0.06, 0.02, m.carbon);
      roof.rotation.x = Math.PI / 2; roof.position.set(0, 1.12, -0.08); this.carRoot.add(roof);

      const ws = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.03, 1.06), m.glass);
      ws.position.set(0, 0.90, 0.88); ws.rotation.x = 0.44; this.carRoot.add(ws);

      [-0.65, 0.65].forEach((x) => {
        const ap = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.065, 1.08), m.carbon);
        ap.position.set(x, 0.90, 0.88); ap.rotation.x = 0.44; this.carRoot.add(ap);
        const cp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 1.18), m.paint);
        cp.position.set(x * 1.12, 0.94, -0.96); cp.rotation.x = -0.28; this.carRoot.add(cp);
      });

      // Cockpit
      const tunnel = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 1.56), m.carbon);
      tunnel.position.set(0, 0.42, 0.12); this.carRoot.add(tunnel);
      const dash = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.20, 0.42), m.alcantara);
      dash.position.set(0, 0.65, 0.80); this.carRoot.add(dash);
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.022, 18, 36), m.alcantara);
      wheel.position.set(-0.36, 0.72, 0.46); wheel.rotation.x = -0.25; this.carRoot.add(wheel);
      const gauge = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.11, 0.025), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
      gauge.position.set(-0.36, 0.75, 0.72); this.carRoot.add(gauge);

      [-0.36, 0.36].forEach((x) => {
        const sb = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.48), m.alcantara);
        sb.position.set(x, 0.38, 0.08); this.carRoot.add(sb);
        const sback = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.64, 0.09), m.alcantara);
        sback.position.set(x, 0.64, -0.18); sback.rotation.x = -0.22; this.carRoot.add(sback);
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.48, 0.10), m.accent);
        stripe.position.set(x, 0.65, -0.175); stripe.rotation.x = -0.22; this.carRoot.add(stripe);
      });

      // Frunk
      const frunkTub = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.20, 0.96), m.carbon);
      frunkTub.position.set(0, 0.42, 1.66); this.carRoot.add(frunkTub);
      const strutBar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.18, 16), m.chrome);
      strutBar.rotation.z = Math.PI / 2; strutBar.position.set(0, 0.60, 1.38); this.carRoot.add(strutBar);

      // Engine Bay
      const bayFloor = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.05, 1.40), m.gold);
      bayFloor.position.set(0, 0.41, -1.42); this.carRoot.add(bayFloor);
      const vBlock = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.28, 0.92), m.chrome);
      vBlock.position.set(0, 0.54, -1.44); this.carRoot.add(vBlock);
      [-0.19, 0.19].forEach((x) => {
        const plenum = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.10, 0.88), m.accent);
        plenum.position.set(x, 0.72, -1.44); plenum.rotation.z = x > 0 ? -0.25 : 0.25; this.carRoot.add(plenum);
        for (let c = 0; c < 6; c++) {
          const runner = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.12, 12), m.chrome);
          runner.position.set(x * 0.72, 0.68, -1.08 - c * 0.14); runner.rotation.z = x > 0 ? 0.35 : -0.35;
          this.carRoot.add(runner);
        }
      });

      // Articulated Scissor Doors (UPWARD)
      const leftDoorPivot = new THREE.Group();
      leftDoorPivot.position.set(-0.88, 0.58, 0.68);
      this.carRoot.add(leftDoorPivot);
      const ldPanel = this.createExtrudedPart([[-0.64, -0.20], [0.64, -0.20], [0.60, 0.21], [-0.58, 0.16]], 0.08, 0.025, m.paint);
      ldPanel.rotation.y = Math.PI / 2; ldPanel.position.set(-0.04, -0.02, -0.66); leftDoorPivot.add(ldPanel);
      const ldGlass = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.28, 0.94), m.glass);
      ldGlass.position.set(-0.02, 0.32, -0.64); ldGlass.rotation.z = -0.25; leftDoorPivot.add(ldGlass);
      const ldMirror = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.05, 0.11), m.carbon);
      ldMirror.position.set(-0.16, 0.20, -0.18); leftDoorPivot.add(ldMirror);
      tag(leftDoorPivot, 'leftDoor');

      const rightDoorPivot = new THREE.Group();
      rightDoorPivot.position.set(0.88, 0.58, 0.68);
      this.carRoot.add(rightDoorPivot);
      const rdPanel = this.createExtrudedPart([[-0.64, -0.20], [0.64, -0.20], [0.60, 0.21], [-0.58, 0.16]], 0.08, 0.025, m.paint);
      rdPanel.rotation.y = Math.PI / 2; rdPanel.position.set(0.04, -0.02, -0.66); rightDoorPivot.add(rdPanel);
      const rdGlass = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.28, 0.94), m.glass);
      rdGlass.position.set(0.02, 0.32, -0.64); rdGlass.rotation.z = 0.25; rightDoorPivot.add(rdGlass);
      const rdMirror = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.05, 0.11), m.carbon);
      rdMirror.position.set(0.16, 0.20, -0.18); rightDoorPivot.add(rdMirror);
      tag(rightDoorPivot, 'rightDoor');

      // Bonnet
      const bonnetPivot = new THREE.Group();
      bonnetPivot.position.set(0, 0.68, 1.12);
      this.carRoot.add(bonnetPivot);
      const bonnetMesh = this.createExtrudedPart([[-0.62, -0.56], [0.62, -0.56], [0.56, 0.56], [-0.56, 0.56]], 0.04, 0.02, m.paint);
      bonnetMesh.rotation.x = Math.PI / 2 + 0.18; bonnetMesh.position.set(0, -0.08, 0.56); bonnetPivot.add(bonnetMesh);
      tag(bonnetPivot, 'bonnet');

      // Engine Cover
      const engineCoverPivot = new THREE.Group();
      engineCoverPivot.position.set(0, 0.82, -2.12);
      this.carRoot.add(engineCoverPivot);
      const coverFrame = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.055, 1.38), m.carbon);
      coverFrame.position.set(0, 0.04, 0.69); coverFrame.rotation.x = -0.12; engineCoverPivot.add(coverFrame);
      const coverGlass = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.025, 1.05), m.glass);
      coverGlass.position.set(0, 0.06, 0.69); coverGlass.rotation.x = -0.12; engineCoverPivot.add(coverGlass);
      tag(engineCoverPivot, 'engineCover');

      // Rear Wing
      const rearWingPivot = new THREE.Group();
      rearWingPivot.position.set(0, isHyper ? 0.90 : 0.85, -2.26);
      this.carRoot.add(rearWingPivot);
      const wingBlade = this.createExtrudedPart([[-0.92, -0.12], [0.92, -0.12], [0.88, 0.12], [-0.88, 0.12]], 0.028, 0.012, m.carbon);
      wingBlade.rotation.x = Math.PI / 2; wingBlade.position.set(0, 0.02, 0); rearWingPivot.add(wingBlade);
      [-0.55, 0.55].forEach((x) => {
        const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.18, 0.10), m.carbon);
        pylon.position.set(x, -0.07, 0); rearWingPivot.add(pylon);
      });
      tag(rearWingPivot, 'rearWing');

      this.pivots = { leftDoorPivot, rightDoorPivot, bonnetPivot, engineCoverPivot, rearWingPivot };
      this.addWheel(-0.94, 1.54, 0.35, 0.30, false);
      this.addWheel(0.94, 1.54, 0.35, 0.30, false);
      this.addWheel(-0.96, -1.52, 0.38, 0.33, false);
      this.addWheel(0.96, -1.52, 0.38, 0.33, false);
    }

    buildFormulaChassis(tag) {
      const m = this.mats;
      const floorPlank = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.06, 4.9), m.carbon);
      floorPlank.position.set(0, 0.14, 0); this.carRoot.add(floorPlank);

      const tub = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.42, 2.2), m.paint);
      tub.position.set(0, 0.42, 0.35); this.carRoot.add(tub);

      [-0.56, 0.56].forEach((x) => {
        const sidepod = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.38, 1.95), m.paint);
        sidepod.position.set(x, 0.38, -0.35); this.carRoot.add(sidepod);
      });

      // Internal F1 V6 Hybrid Power Unit
      const pu = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.34, 1.25), m.chrome);
      pu.position.set(0, 0.42, -1.15); this.carRoot.add(pu);
      const turbo = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.32, 24), m.gold);
      turbo.rotation.x = Math.PI / 2; turbo.position.set(0, 0.56, -1.45); this.carRoot.add(turbo);

      // Cockpit seat & F1 steering wheel
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.72), m.alcantara);
      seat.position.set(0, 0.36, 0.12); this.carRoot.add(seat);
      const f1Wheel = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.04), m.carbon);
      f1Wheel.position.set(0, 0.58, 0.58); this.carRoot.add(f1Wheel);

      // Articulated Halo (mapped to leftDoor/rightDoor)
      const leftDoorPivot = new THREE.Group();
      leftDoorPivot.position.set(0, 0.68, 0.65);
      this.carRoot.add(leftDoorPivot);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.03, 12, 24, Math.PI), m.carbon);
      halo.rotation.x = Math.PI / 2; halo.position.set(0, 0.06, -0.45); leftDoorPivot.add(halo);
      tag(leftDoorPivot, 'leftDoor');

      const rightDoorPivot = new THREE.Group();
      this.carRoot.add(rightDoorPivot);

      // Front Nosecone + Front Wing (mapped to bonnet)
      const bonnetPivot = new THREE.Group();
      bonnetPivot.position.set(0, 0.38, 1.40);
      this.carRoot.add(bonnetPivot);
      const nose = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.20, 1.15), m.paint);
      nose.position.set(0, -0.04, 0.58); nose.rotation.x = 0.14; bonnetPivot.add(nose);
      const fWing = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.04, 0.42), m.carbon);
      fWing.position.set(0, -0.20, 1.05); bonnetPivot.add(fWing);
      tag(bonnetPivot, 'bonnet');

      // Rear Engine Cowl (mapped to engineCover)
      const engineCoverPivot = new THREE.Group();
      engineCoverPivot.position.set(0, 0.65, -2.05);
      this.carRoot.add(engineCoverPivot);
      const cowl = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.42, 1.55), m.paint);
      cowl.position.set(0, -0.05, 0.78); engineCoverPivot.add(cowl);
      tag(engineCoverPivot, 'engineCover');

      // Rear Wing DRS
      const rearWingPivot = new THREE.Group();
      rearWingPivot.position.set(0, 0.94, -2.28);
      this.carRoot.add(rearWingPivot);
      const rw = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.04, 0.32), m.carbon);
      rearWingPivot.add(rw);
      tag(rearWingPivot, 'rearWing');

      this.pivots = { leftDoorPivot, rightDoorPivot, bonnetPivot, engineCoverPivot, rearWingPivot };
      this.addWheel(-0.92, 1.68, 0.36, 0.34, false);
      this.addWheel(0.92, 1.68, 0.36, 0.34, false);
      this.addWheel(-0.94, -1.55, 0.38, 0.42, false);
      this.addWheel(0.94, -1.55, 0.38, 0.42, false);
    }

    buildOffroadChassis(tag) {
      const m = this.mats;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.24, 4.75), m.carbon);
      frame.position.set(0, 0.54, 0); this.carRoot.add(frame);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.78, 2.25), m.paint);
      cabin.position.set(0, 1.42, -0.45); this.carRoot.add(cabin);

      const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.56, 0.06), m.glass);
      windshield.position.set(0, 1.38, 0.72); windshield.rotation.x = -0.18; this.carRoot.add(windshield);

      [-0.90, 0.90].forEach((x) => {
        const fenderF = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.42, 1.28), m.paint);
        fenderF.position.set(x, 0.98, 1.62); this.carRoot.add(fenderF);
        const fenderR = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.42, 1.32), m.paint);
        fenderR.position.set(x, 0.98, -1.52); this.carRoot.add(fenderR);
      });

      const grille = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.38, 0.14), m.carbon);
      grille.position.set(0, 0.92, 2.34); this.carRoot.add(grille);

      // Engine & Interior
      const v8 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.88), m.chrome);
      v8.position.set(0, 0.88, 1.65); this.carRoot.add(v8);
      const seatL = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.65, 0.48), m.alcantara);
      seatL.position.set(-0.44, 0.96, 0.15); this.carRoot.add(seatL);
      const seatR = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.65, 0.48), m.alcantara);
      seatR.position.set(0.44, 0.96, 0.15); this.carRoot.add(seatR);

      // Left Doors (swing outward)
      const leftDoorPivot = new THREE.Group();
      leftDoorPivot.position.set(-0.98, 0.95, 0.62);
      this.carRoot.add(leftDoorPivot);
      const ld = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.68, 1.15), m.paint);
      ld.position.set(0, 0, -0.58); leftDoorPivot.add(ld);
      tag(leftDoorPivot, 'leftDoor');

      // Right Doors (swing outward)
      const rightDoorPivot = new THREE.Group();
      rightDoorPivot.position.set(0.98, 0.95, 0.62);
      this.carRoot.add(rightDoorPivot);
      const rd = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.68, 1.15), m.paint);
      rd.position.set(0, 0, -0.58); rightDoorPivot.add(rd);
      tag(rightDoorPivot, 'rightDoor');

      // Front Bonnet
      const bonnetPivot = new THREE.Group();
      bonnetPivot.position.set(0, 1.16, 0.92);
      this.carRoot.add(bonnetPivot);
      const hood = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.08, 1.38), m.paint);
      hood.position.set(0, 0, 0.69); bonnetPivot.add(hood);
      tag(bonnetPivot, 'bonnet');

      // Rear Tailgate (mapped to engineCover)
      const engineCoverPivot = new THREE.Group();
      engineCoverPivot.position.set(-0.94, 0.98, -2.32);
      this.carRoot.add(engineCoverPivot);
      const gate = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.72, 0.12), m.paint);
      gate.position.set(0.94, 0, 0); engineCoverPivot.add(gate);
      tag(engineCoverPivot, 'engineCover');

      // Roof Rack / Spoiler (mapped to rearWing)
      const rearWingPivot = new THREE.Group();
      rearWingPivot.position.set(0, 1.84, -0.45);
      this.carRoot.add(rearWingPivot);
      const rack = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.06, 1.85), m.carbon);
      rearWingPivot.add(rack);
      tag(rearWingPivot, 'rearWing');

      this.pivots = { leftDoorPivot, rightDoorPivot, bonnetPivot, engineCoverPivot, rearWingPivot };
      this.addWheel(-1.02, 1.56, 0.48, 0.36, true);
      this.addWheel(1.02, 1.56, 0.48, 0.36, true);
      this.addWheel(-1.02, -1.56, 0.48, 0.36, true);
      this.addWheel(1.02, -1.56, 0.48, 0.36, true);
    }

    loadCar(car) {
      this.ensureInit();
      if (!car) return;
      this.buildCar(car.category);
      this.setPaint(car.paintHex || '#d96216');
      Object.keys(this.partState).forEach((k) => {
        this.partState[k].open = false;
        this.partState[k].progress = 0;
      });
      this.resize();
    }

    setPaint(hex) {
      if (!this.mats) return;
      this.mats.paint.color.set(hex);
      this.mats.accent.color.set(hex);
    }

    setTheme(isDark) {
      if (!this.scene) return;
      const bg = isDark ? 0x0b0e14 : 0xdde3ec;
      this.scene.background.setHex(bg);
      this.scene.fog.color.setHex(bg);
      if (this.floorMat) this.floorMat.color.setHex(isDark ? 0x151a26 : 0xcbd3df);
    }

    togglePart(key, force) {
      if (!this.partState[key]) return false;
      const next = typeof force === 'boolean' ? force : !this.partState[key].open;
      this.partState[key].open = next;
      return next;
    }

    setAllParts(open) {
      Object.keys(this.partState).forEach((k) => { this.partState[k].open = Boolean(open); });
    }

    setCameraPreset(name) {
      const p = this.camPresets[name];
      if (p) Object.assign(this.camTarget, p);
    }

    setAutoOrbit(on) {
      this.autoOrbit = Boolean(on);
    }

    resize() {
      if (!this.renderer || !this.canvas) return;
      const rect = this.canvas.parentElement ? this.canvas.parentElement.getBoundingClientRect() : { width: 800, height: 420 };
      const w = Math.max(300, rect.width || 800);
      const h = Math.max(240, rect.height || 420);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h, false);
    }

    bindPointer() {
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2();

      this.canvas.addEventListener('pointerdown', (e) => {
        this.isDragging = true;
        this.dragMoved = false;
        this.prevPointer = { x: e.clientX, y: e.clientY };
      });

      window.addEventListener('pointermove', (e) => {
        if (!this.isDragging) return;
        const dx = e.clientX - this.prevPointer.x;
        const dy = e.clientY - this.prevPointer.y;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) this.dragMoved = true;
        this.prevPointer = { x: e.clientX, y: e.clientY };
        this.camTarget.theta -= dx * 0.008;
        this.camTarget.phi = Math.max(0.35, Math.min(1.46, this.camTarget.phi - dy * 0.006));
      });

      window.addEventListener('pointerup', (e) => {
        if (!this.isDragging) return;
        this.isDragging = false;
        if (!this.dragMoved && this.clickableGroups.length > 0) {
          const rect = this.canvas.getBoundingClientRect();
          ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(ndc, this.camera);
          const hits = raycaster.intersectObjects(this.clickableGroups, true);
          if (hits.length > 0 && hits[0].object.userData.partKey) {
            const key = hits[0].object.userData.partKey;
            const next = this.togglePart(key);
            if (typeof this.onPartToggle === 'function') this.onPartToggle(key, next);
          }
        }
      });

      this.canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.camTarget.radius = Math.max(2.5, Math.min(11.5, this.camTarget.radius + e.deltaY * 0.004));
      }, { passive: false });
    }

    animate() {
      requestAnimationFrame(() => this.animate());
      if (!this.renderer || !this.pivots) return;

      Object.keys(this.partState).forEach((k) => {
        const st = this.partState[k];
        st.progress += ((st.open ? 1 : 0) - st.progress) * 0.11;
      });

      const ld = this.partState.leftDoor.progress;
      const rd = this.partState.rightDoor.progress;
      const bn = this.partState.bonnet.progress;
      const ec = this.partState.engineCover.progress;
      const rw = this.partState.rearWing.progress;

      if (this.currentCategory === 'formula') {
        if (this.pivots.leftDoorPivot) this.pivots.leftDoorPivot.position.y = 0.68 + ld * 0.55;
        if (this.pivots.bonnetPivot) this.pivots.bonnetPivot.position.z = 1.40 + bn * 0.65;
        if (this.pivots.engineCoverPivot) this.pivots.engineCoverPivot.rotation.x = ec * 0.72;
        if (this.pivots.rearWingPivot) this.pivots.rearWingPivot.rotation.x = rw * 0.35;
      } else if (this.currentCategory === 'offroad') {
        if (this.pivots.leftDoorPivot) this.pivots.leftDoorPivot.rotation.y = -ld * 1.15;
        if (this.pivots.rightDoorPivot) this.pivots.rightDoorPivot.rotation.y = rd * 1.15;
        if (this.pivots.bonnetPivot) this.pivots.bonnetPivot.rotation.x = -bn * 0.85;
        if (this.pivots.engineCoverPivot) this.pivots.engineCoverPivot.rotation.y = -ec * 1.15;
        if (this.pivots.rearWingPivot) this.pivots.rearWingPivot.position.y = 1.84 + rw * 0.18;
      } else {
        // Supercar & Hypercar upward-opening scissor doors!
        if (this.pivots.leftDoorPivot) {
          this.pivots.leftDoorPivot.rotation.x = ld * 1.15;
          this.pivots.leftDoorPivot.rotation.z = ld * 0.15;
        }
        if (this.pivots.rightDoorPivot) {
          this.pivots.rightDoorPivot.rotation.x = rd * 1.15;
          this.pivots.rightDoorPivot.rotation.z = -rd * 0.15;
        }
        if (this.pivots.bonnetPivot) this.pivots.bonnetPivot.rotation.x = -bn * 0.92;
        if (this.pivots.engineCoverPivot) this.pivots.engineCoverPivot.rotation.x = ec * 0.88;
        if (this.pivots.rearWingPivot) {
          this.pivots.rearWingPivot.position.y = (this.currentCategory === 'hypercar' ? 0.90 : 0.85) + rw * 0.22;
          this.pivots.rearWingPivot.rotation.x = rw * 0.22;
        }
      }

      if (this.engineBayLight) this.engineBayLight.intensity = ec * 3.5;
      if (this.frunkLight) this.frunkLight.intensity = bn * 2.5;

      if (this.autoOrbit && !this.isDragging) {
        this.camTarget.theta += 0.0045;
      }

      this.camCurrent.theta += (this.camTarget.theta - this.camCurrent.theta) * 0.1;
      this.camCurrent.phi += (this.camTarget.phi - this.camCurrent.phi) * 0.1;
      this.camCurrent.radius += (this.camTarget.radius - this.camCurrent.radius) * 0.1;
      this.camCurrent.lookY += (this.camTarget.lookY - this.camCurrent.lookY) * 0.1;
      this.camCurrent.lookZ += (this.camTarget.lookZ - this.camCurrent.lookZ) * 0.1;

      this.camera.position.x = this.camCurrent.radius * Math.sin(this.camCurrent.phi) * Math.sin(this.camCurrent.theta);
      this.camera.position.y = this.camCurrent.lookY + this.camCurrent.radius * Math.cos(this.camCurrent.phi);
      this.camera.position.z = this.camCurrent.lookZ + this.camCurrent.radius * Math.sin(this.camCurrent.phi) * Math.cos(this.camCurrent.theta);
      this.camera.lookAt(0, this.camCurrent.lookY, this.camCurrent.lookZ);

      this.renderer.render(this.scene, this.camera);
    }
  }

  const Engine3D = {
    heroViewer: null,
    studioViewer: null,
    studio3D: null,

    init(heroImg, studioImg, studio3DCanvas) {
      this.heroViewer = new PhotoCinemaViewer(heroImg, heroImg ? heroImg.parentElement : null);
      this.studioViewer = new PhotoCinemaViewer(studioImg, studioImg ? studioImg.parentElement : null);
      if (studio3DCanvas) {
        this.studio3D = new ArticulatedCarStudio3D(studio3DCanvas);
      }
    },

    isDarkMode() {
      return darkModeActive;
    },

    setDarkModeWithHeadlights(isDark) {
      darkModeActive = Boolean(isDark);
      if (this.heroViewer) this.heroViewer.setTheme(darkModeActive);
      if (this.studioViewer) this.studioViewer.setTheme(darkModeActive);
      if (this.studio3D) this.studio3D.setTheme(darkModeActive);
    },

    getFallbackUri(car) {
      return buildFallbackDataUri(car);
    }
  };

  global.Engine3D = Engine3D;
})(window);
