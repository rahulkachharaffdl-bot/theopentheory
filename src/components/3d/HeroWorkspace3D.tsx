import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroWorkspace3DProps {
  className?: string;
  onLoaded?: () => void;
}

export function HeroWorkspace3D({ className = '', onLoaded }: HeroWorkspace3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // SCENE, CAMERA, RENDERER
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0D1B2A'); // Deepest architectural navy
    scene.fog = new THREE.FogExp2('#0D1B2A', 0.05);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(3.8, 2.5, 4.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.appendChild(renderer.domElement);

    // MATERIALS
    const oakWoodMaterial = new THREE.MeshStandardMaterial({
      color: '#B28B61',
      roughness: 0.45,
      metalness: 0.08,
    });

    const darkOakMaterial = new THREE.MeshStandardMaterial({
      color: '#6E4E2C',
      roughness: 0.6,
      metalness: 0.05,
    });

    const brushedBrassMaterial = new THREE.MeshStandardMaterial({
      color: '#D4AF37',
      roughness: 0.28,
      metalness: 0.85,
    });

    const navyMetalMaterial = new THREE.MeshStandardMaterial({
      color: '#172A45',
      roughness: 0.35,
      metalness: 0.75,
    });

    const matteCharcoalMaterial = new THREE.MeshStandardMaterial({
      color: '#1C1F26',
      roughness: 0.5,
      metalness: 0.3,
    });

    const frostedGlassMaterial = new THREE.MeshPhysicalMaterial({
      color: '#A8BDD1',
      transparent: true,
      opacity: 0.65,
      roughness: 0.25,
      transmission: 0.75,
      ior: 1.45,
      thickness: 0.4,
    });

    const screenMaterial = new THREE.MeshBasicMaterial({
      color: '#E8F1F5',
    });

    const ceramicWhiteMaterial = new THREE.MeshStandardMaterial({
      color: '#F7F3EE',
      roughness: 0.85,
      metalness: 0.02,
    });

    const plantGreenDark = new THREE.MeshStandardMaterial({
      color: '#1B3D18',
      roughness: 0.4,
      metalness: 0.1,
      side: THREE.DoubleSide,
    });

    const plantGreenLight = new THREE.MeshStandardMaterial({
      color: '#2E6329',
      roughness: 0.35,
      metalness: 0.1,
      side: THREE.DoubleSide,
    });

    // ARCHITECTURAL GROUP
    const sceneGroup = new THREE.Group();
    scene.add(sceneGroup);

    // 1. FLOOR & BACK WALL
    const floorGeo = new THREE.PlaneGeometry(16, 16);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#111D2D',
      roughness: 0.7,
      metalness: 0.15,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.01;
    floor.receiveShadow = true;
    sceneGroup.add(floor);

    // Subtle floor area rug under workspace
    const rugGeo = new THREE.PlaneGeometry(4.4, 3.4);
    const rugMat = new THREE.MeshStandardMaterial({
      color: '#18273A',
      roughness: 0.95,
      metalness: 0.0,
    });
    const rug = new THREE.Mesh(rugGeo, rugMat);
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(0, 0.005, 0.2);
    rug.receiveShadow = true;
    sceneGroup.add(rug);

    // Back architectural wall
    const wallGeo = new THREE.PlaneGeometry(16, 8);
    const wallMat = new THREE.MeshStandardMaterial({
      color: '#132135',
      roughness: 0.85,
      metalness: 0.05,
    });
    const backWall = new THREE.Mesh(wallGeo, wallMat);
    backWall.position.set(0, 4, -3.2);
    backWall.receiveShadow = true;
    sceneGroup.add(backWall);

    // 2. THE EXECUTIVE OAK WORKSTATION DESK
    const deskGroup = new THREE.Group();
    deskGroup.position.set(0, 0, 0);

    // Desktop surface
    const deskTopGeo = new THREE.BoxGeometry(2.6, 0.07, 1.3);
    const deskTop = new THREE.Mesh(deskTopGeo, oakWoodMaterial);
    deskTop.position.set(0, 1.05, 0);
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    deskGroup.add(deskTop);

    // Chamfer edge trim in brushed brass
    const trimGeo = new THREE.BoxGeometry(2.62, 0.015, 1.32);
    const trim = new THREE.Mesh(trimGeo, brushedBrassMaterial);
    trim.position.set(0, 1.02, 0);
    deskGroup.add(trim);

    // Desk Legs (Matte Navy steel with brass accents)
    const legGeo = new THREE.CylinderGeometry(0.035, 0.035, 1.05, 16);
    const legPositions: [number, number, number][] = [
      [-1.15, 0.525, -0.5],
      [1.15, 0.525, -0.5],
      [-1.15, 0.525, 0.5],
      [1.15, 0.525, 0.5],
    ];

    legPositions.forEach(([x, y, z]) => {
      const leg = new THREE.Mesh(legGeo, navyMetalMaterial);
      leg.position.set(x, y, z);
      leg.castShadow = true;
      leg.receiveShadow = true;
      deskGroup.add(leg);

      // Brass foot caps
      const capGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.08, 16);
      const cap = new THREE.Mesh(capGeo, brushedBrassMaterial);
      cap.position.set(x, 0.04, z);
      deskGroup.add(cap);
    });

    // Leather desk blotter
    const blotterGeo = new THREE.BoxGeometry(1.2, 0.01, 0.65);
    const blotterMat = new THREE.MeshStandardMaterial({
      color: '#212936',
      roughness: 0.75,
      metalness: 0.1,
    });
    const blotter = new THREE.Mesh(blotterGeo, blotterMat);
    blotter.position.set(0, 1.09, 0.1);
    blotter.receiveShadow = true;
    deskGroup.add(blotter);

    sceneGroup.add(deskGroup);

    // 3. FLUTED GLASS ARCHITECTURAL PARTITION SCREEN
    const partitionGroup = new THREE.Group();
    partitionGroup.position.set(0, 0, -1.1);

    const partitionFrameGeo = new THREE.BoxGeometry(3.2, 2.4, 0.05);
    const partitionFrame = new THREE.Mesh(partitionFrameGeo, navyMetalMaterial);
    partitionFrame.position.set(0, 1.6, 0);
    partitionGroup.add(partitionFrame);

    const glassPanels = 5;
    const panelWidth = 0.58;
    for (let i = 0; i < glassPanels; i++) {
      const x = -1.16 + i * panelWidth;
      const glassGeo = new THREE.BoxGeometry(panelWidth - 0.04, 2.2, 0.02);
      const glass = new THREE.Mesh(glassGeo, frostedGlassMaterial);
      glass.position.set(x, 1.6, 0);
      glass.castShadow = true;
      partitionGroup.add(glass);

      // Vertical fluted rib accents
      for (let r = -0.22; r <= 0.22; r += 0.08) {
        const ribGeo = new THREE.CylinderGeometry(0.008, 0.008, 2.18, 8);
        const rib = new THREE.Mesh(ribGeo, brushedBrassMaterial);
        rib.position.set(x + r, 1.6, 0.015);
        partitionGroup.add(rib);
      }
    }
    sceneGroup.add(partitionGroup);

    // 4. THE ERGONOMIC DESIGNER TASK CHAIR
    const chairGroup = new THREE.Group();
    chairGroup.position.set(0, 0, 0.95);
    chairGroup.rotation.y = Math.PI - 0.35; // Angled invitingly

    // Base star legs
    const starBase = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const angle = (i * 2 * Math.PI) / 5;
      const legArmGeo = new THREE.BoxGeometry(0.35, 0.03, 0.04);
      const legArm = new THREE.Mesh(legArmGeo, brushedBrassMaterial);
      legArm.position.set(Math.cos(angle) * 0.18, 0.1, Math.sin(angle) * 0.18);
      legArm.rotation.y = -angle;
      starBase.add(legArm);

      // Caster wheel
      const wheelGeo = new THREE.SphereGeometry(0.035, 12, 12);
      const wheel = new THREE.Mesh(wheelGeo, matteCharcoalMaterial);
      wheel.position.set(Math.cos(angle) * 0.35, 0.035, Math.sin(angle) * 0.35);
      starBase.add(wheel);
    }
    chairGroup.add(starBase);

    // Hydraulic stem
    const stemGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.45, 16);
    const stem = new THREE.Mesh(stemGeo, brushedBrassMaterial);
    stem.position.set(0, 0.32, 0);
    chairGroup.add(stem);

    // Chair seat
    const seatGeo = new THREE.CylinderGeometry(0.36, 0.34, 0.08, 24);
    const seatMat = new THREE.MeshStandardMaterial({
      color: '#172A45',
      roughness: 0.55,
      metalness: 0.1,
    });
    const seat = new THREE.Mesh(seatGeo, seatMat);
    seat.position.set(0, 0.56, 0);
    seat.scale.set(1, 1, 1.15);
    seat.castShadow = true;
    chairGroup.add(seat);

    // Curved Ergonomic Backrest
    const backCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.28, 0, -0.05),
      new THREE.Vector3(0, 0.05, 0.05),
      new THREE.Vector3(0.28, 0, -0.05),
    ]);
    const backExtrudeGeo = new THREE.BoxGeometry(0.58, 0.65, 0.04);
    const backrest = new THREE.Mesh(backExtrudeGeo, seatMat);
    backrest.position.set(0, 0.95, -0.26);
    backrest.rotation.x = 0.15;
    backrest.castShadow = true;
    chairGroup.add(backrest);

    // Lumbar spine support ring
    const lumbarRingGeo = new THREE.TorusGeometry(0.18, 0.015, 12, 24);
    const lumbarRing = new THREE.Mesh(lumbarRingGeo, brushedBrassMaterial);
    lumbarRing.position.set(0, 0.88, -0.32);
    lumbarRing.rotation.y = Math.PI / 2;
    chairGroup.add(lumbarRing);

    sceneGroup.add(chairGroup);

    // 5. MINIMALIST ULTRA-SLIM WORKSTATION MONITOR
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(0, 1.09, -0.2);

    // Monitor stand base
    const mBaseGeo = new THREE.BoxGeometry(0.3, 0.015, 0.22);
    const mBase = new THREE.Mesh(mBaseGeo, brushedBrassMaterial);
    mBase.position.set(0, 0.01, 0);
    monitorGroup.add(mBase);

    // Stand neck
    const mNeckGeo = new THREE.BoxGeometry(0.04, 0.32, 0.04);
    const mNeck = new THREE.Mesh(mNeckGeo, brushedBrassMaterial);
    mNeck.position.set(0, 0.17, -0.06);
    mNeck.rotation.x = -0.1;
    monitorGroup.add(mNeck);

    // Display frame
    const mDisplayGeo = new THREE.BoxGeometry(1.15, 0.65, 0.02);
    const mDisplay = new THREE.Mesh(mDisplayGeo, navyMetalMaterial);
    mDisplay.position.set(0, 0.44, 0);
    mDisplay.castShadow = true;
    monitorGroup.add(mDisplay);

    // Display screen with subtle glow
    const mScreenGeo = new THREE.PlaneGeometry(1.11, 0.61);
    const mScreen = new THREE.Mesh(mScreenGeo, screenMaterial);
    mScreen.position.set(0, 0.44, 0.012);
    monitorGroup.add(mScreen);

    // Minimal keyboard & mouse
    const kbGeo = new THREE.BoxGeometry(0.42, 0.012, 0.14);
    const kb = new THREE.Mesh(kbGeo, ceramicWhiteMaterial);
    kb.position.set(0, 0.01, 0.22);
    monitorGroup.add(kb);

    const mouseGeo = new THREE.BoxGeometry(0.06, 0.018, 0.1);
    const mouse = new THREE.Mesh(mouseGeo, ceramicWhiteMaterial);
    mouse.position.set(0.32, 0.012, 0.22);
    monitorGroup.add(mouse);

    sceneGroup.add(monitorGroup);

    // 6. ARCHITECTURAL DESK LAMP (BRASS WITH WARM POOL OF LIGHT)
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-0.85, 1.09, -0.25);

    const lampBaseGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.02, 24);
    const lampBase = new THREE.Mesh(lampBaseGeo, brushedBrassMaterial);
    lampBase.position.set(0, 0.01, 0);
    lampGroup.add(lampBase);

    const lampStemGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.48, 16);
    const lampStem = new THREE.Mesh(lampStemGeo, brushedBrassMaterial);
    lampStem.position.set(0, 0.24, 0);
    lampStem.rotation.z = -0.15;
    lampGroup.add(lampStem);

    const lampArmGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.32, 16);
    const lampArm = new THREE.Mesh(lampArmGeo, brushedBrassMaterial);
    lampArm.position.set(0.12, 0.46, 0);
    lampArm.rotation.z = Math.PI / 3;
    lampGroup.add(lampArm);

    const lampHeadGeo = new THREE.ConeGeometry(0.08, 0.12, 24, 1, true);
    const lampHead = new THREE.Mesh(lampHeadGeo, navyMetalMaterial);
    lampHead.position.set(0.24, 0.52, 0);
    lampHead.rotation.z = Math.PI;
    lampGroup.add(lampHead);

    // Local warm desk spotlight
    const deskSpot = new THREE.SpotLight('#FFE8C2', 2.8, 2.5, Math.PI / 4, 0.6, 1.2);
    deskSpot.position.set(-0.6, 1.6, -0.25);
    deskSpot.target.position.set(-0.3, 1.05, 0.1);
    deskSpot.castShadow = true;
    deskSpot.shadow.bias = -0.0005;
    sceneGroup.add(deskSpot);
    sceneGroup.add(deskSpot.target);

    sceneGroup.add(lampGroup);

    // 7. BOTANICAL FIDDLE LEAF PLANTER
    const plantGroup = new THREE.Group();
    plantGroup.position.set(0.92, 1.09, -0.3);

    // Fluted ceramic pot
    const potGeo = new THREE.CylinderGeometry(0.12, 0.09, 0.22, 24);
    const pot = new THREE.Mesh(potGeo, ceramicWhiteMaterial);
    pot.position.set(0, 0.11, 0);
    pot.castShadow = true;
    plantGroup.add(pot);

    // Plant stems & leaves
    for (let i = 0; i < 7; i++) {
      const angle = (i * 2 * Math.PI) / 7 + 0.3;
      const height = 0.25 + (i % 3) * 0.08;

      const stemMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.006, 0.008, height, 8),
        plantGreenDark
      );
      stemMesh.position.set(
        Math.cos(angle) * 0.04,
        0.2 + height / 2,
        Math.sin(angle) * 0.04
      );
      stemMesh.rotation.z = Math.sin(angle) * 0.25;
      stemMesh.rotation.x = Math.cos(angle) * 0.25;
      plantGroup.add(stemMesh);

      // Broad sculptural leaf
      const leafGeo = new THREE.SphereGeometry(0.1, 12, 12);
      leafGeo.scale(1, 0.15, 1.6);
      const leaf = new THREE.Mesh(leafGeo, i % 2 === 0 ? plantGreenLight : plantGreenDark);
      leaf.position.set(
        Math.cos(angle) * 0.12,
        0.2 + height,
        Math.sin(angle) * 0.12
      );
      leaf.rotation.y = angle;
      leaf.rotation.x = 0.45;
      leaf.castShadow = true;
      plantGroup.add(leaf);
    }
    sceneGroup.add(plantGroup);

    // 8. CERAMIC ESPRESSO CUP & ARTISAN NOTEBOOK
    const mugGroup = new THREE.Group();
    mugGroup.position.set(-0.7, 1.09, 0.2);

    const saucerGeo = new THREE.CylinderGeometry(0.075, 0.065, 0.012, 24);
    const saucer = new THREE.Mesh(saucerGeo, ceramicWhiteMaterial);
    saucer.position.set(0, 0.006, 0);
    mugGroup.add(saucer);

    const cupGeo = new THREE.CylinderGeometry(0.042, 0.038, 0.065, 24);
    const cup = new THREE.Mesh(cupGeo, ceramicWhiteMaterial);
    cup.position.set(0, 0.045, 0);
    cup.castShadow = true;
    mugGroup.add(cup);

    // Dark espresso fill
    const espressoGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.005, 24);
    const espressoMat = new THREE.MeshBasicMaterial({ color: '#2B1707' });
    const espresso = new THREE.Mesh(espressoGeo, espressoMat);
    espresso.position.set(0, 0.072, 0);
    mugGroup.add(espresso);

    // Designer notebook with brass pen
    const bookGeo = new THREE.BoxGeometry(0.24, 0.02, 0.32);
    const bookMat = new THREE.MeshStandardMaterial({
      color: '#B28B61',
      roughness: 0.6,
      metalness: 0.05,
    });
    const book = new THREE.Mesh(bookGeo, bookMat);
    book.position.set(0.68, 1.09, 0.25);
    book.rotation.y = -0.2;
    book.castShadow = true;
    sceneGroup.add(book);

    const penGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.18, 12);
    const pen = new THREE.Mesh(penGeo, brushedBrassMaterial);
    pen.position.set(0.68, 1.11, 0.25);
    pen.rotation.z = Math.PI / 2;
    pen.rotation.y = -0.2;
    sceneGroup.add(pen);

    sceneGroup.add(mugGroup);

    // 9. AMBIENT PARTICLES (WARM DUST MOTES FLOATING IN SUNLIGHT)
    const particleCount = 45;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePos[i] = (Math.random() - 0.5) * 4;
      particlePos[i + 1] = Math.random() * 2.5 + 0.5;
      particlePos[i + 2] = (Math.random() - 0.5) * 3;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));

    const particleMat = new THREE.PointsMaterial({
      color: '#B28B61',
      size: 0.03,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    sceneGroup.add(particleSystem);

    // 10. LIGHTING RIG
    // Ambient soft fill
    const ambientLight = new THREE.AmbientLight('#B8CBD9', 0.85);
    scene.add(ambientLight);

    // Warm Key Directional Sunlight (Architectural window light)
    const sunLight = new THREE.DirectionalLight('#FFF3E0', 2.4);
    sunLight.position.set(4.5, 6.5, 3.8);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 16;
    sunLight.shadow.camera.left = -4;
    sunLight.shadow.camera.right = 4;
    sunLight.shadow.camera.top = 4;
    sunLight.shadow.camera.bottom = -4;
    sunLight.shadow.bias = -0.0004;
    scene.add(sunLight);

    // Soft cool rim light for edge definition
    const rimLight = new THREE.DirectionalLight('#5078A0', 1.1);
    rimLight.position.set(-4, 3, -2);
    scene.add(rimLight);

    // WARM COVE ACCENT ON BACK WALL
    const coveLight = new THREE.PointLight('#B28B61', 2.2, 7, 1.2);
    coveLight.position.set(0, 3.2, -2.5);
    scene.add(coveLight);

    // INTERACTION & ANIMATION STATE
    const targetCameraPos = new THREE.Vector3(3.8, 2.5, 4.8);
    const lookAtTarget = new THREE.Vector3(0, 1.1, 0);

    let mouseX = 0;
    let mouseY = 0;
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let orbitAzimuth = 0;
    let orbitPolar = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (isDragging) {
        const deltaX = e.clientX - prevMouseX;
        const deltaY = e.clientY - prevMouseY;
        orbitAzimuth += deltaX * 0.004;
        orbitPolar = Math.max(-0.35, Math.min(0.4, orbitPolar - deltaY * 0.004));
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
      } else {
        mouseX = nx;
        mouseY = ny;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // RESIZE LISTENER
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // ANIMATION LOOP
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Gentle floating animation on particles
      const positions = particleGeo.attributes.position.array as Float32Array;
      for (let i = 1; i < particleCount * 3; i += 3) {
        positions[i] += Math.sin(elapsedTime * 0.8 + i) * 0.0012;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Subtle chair breathing rotation
      if (!prefersReducedMotion) {
        chairGroup.rotation.y = Math.PI - 0.35 + Math.sin(elapsedTime * 0.4) * 0.035;
      }

      // Smooth camera interpolation
      if (!prefersReducedMotion) {
        const desiredX = 3.8 + mouseX * 0.65 + orbitAzimuth * 2.2;
        const desiredY = 2.4 + mouseY * 0.45 + orbitPolar * 2.0;
        const desiredZ = 4.8;

        targetCameraPos.set(desiredX, desiredY, desiredZ);
        camera.position.lerp(targetCameraPos, 0.045);
      }

      camera.lookAt(lookAtTarget);

      renderer.render(scene, camera);
    };

    animate();

    setIsLoading(false);
    if (onLoaded) onLoaded();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);

      renderer.dispose();
      scene.clear();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, [onLoaded]);

  return (
    <div className={`relative w-full h-full overflow-hidden select-none ${className}`}>
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsInteractive(true)}
        onMouseLeave={() => setIsInteractive(false)}
      />

      {/* Subtle architectural interactive helper badge */}
      <div className="absolute bottom-4 right-4 z-20 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#172A45]/80 backdrop-blur-md border border-[#B28B61]/40 text-[11px] uppercase tracking-widest text-[#F7F3EE]">
        <span className="w-2 h-2 rounded-full bg-[#B28B61] animate-pulse" />
        <span>Interactive 3D Workspace · Drag to Orbit</span>
      </div>
    </div>
  );
}

export default HeroWorkspace3D;
