import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function createBrushedMetalTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y++) {
    const v = 112 + Math.floor(Math.random() * 34);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createPcbTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Matte dark teal-slate solder mask
  ctx.fillStyle = '#0B1E26';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle fiberglass weave grid
  ctx.strokeStyle = 'rgba(24, 58, 70, 0.35)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 512; i += 16) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Copper/cyan-tinted traces under solder mask
  ctx.strokeStyle = '#144B5C';
  ctx.lineWidth = 3;
  const traces = [
    [[80, 90], [180, 90], [210, 120], [210, 240]],
    [[80, 110], [165, 110], [195, 140], [195, 250]],
    [[80, 130], [150, 130], [180, 160], [180, 260]],
    [[430, 120], [340, 120], [300, 160], [300, 280]],
    [[430, 150], [355, 150], [315, 190], [315, 290]],
    [[120, 410], [200, 410], [230, 380], [230, 300]],
    [[390, 410], [310, 410], [280, 380], [280, 300]],
  ];
  traces.forEach((pts) => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.stroke();
  });

  // Gold plated vias & pads
  ctx.fillStyle = '#D4A857';
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    ctx.arc(64, 70 + i * 28, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(448, 70 + i * 28, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Silkscreen markings
  ctx.strokeStyle = 'rgba(234, 242, 248, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 464, 464);
  ctx.fillStyle = 'rgba(234, 242, 248, 0.72)';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('TRONIX365 // REV 4.2', 48, 456);
  ctx.font = '14px monospace';
  ctx.fillStyle = 'rgba(0, 217, 245, 0.8)';
  ctx.fillText('CTRL-6DOF-TESTBED', 48, 60);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const RoboticArmCanvas = ({ onReady, onContextLost, activePreset = 'inspect' }) => {
  const containerRef = useRef(null);
  const presetRef = useRef(activePreset);

  useEffect(() => {
    presetRef.current = activePreset;
  }, [activePreset]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId = null;
    let isDisposed = false;
    let isVisible = true;
    let isTabVisible = document.visibilityState === 'visible';

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 540;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e) => {
      e.preventDefault();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      onContextLost?.();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    // Scene & Camera (tighter hero framing)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    camera.position.set(1.62, 1.22, 1.82);

    // Studio Environment Map (PMREM)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.65;
    roomEnv.dispose();

    // Controls (no zoom so scroll is never hijacked)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0.1, 0.44, 0.08);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = 0.38;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.minAzimuthAngle = -Math.PI * 0.65;
    controls.maxAzimuthAngle = Math.PI * 0.65;
    controls.update();

    // Materials
    const brushedTex = createBrushedMetalTexture();
    const pcbTex = createPcbTexture();

    const matTitanium = new THREE.MeshStandardMaterial({
      color: 0x263648,
      metalness: 0.78,
      roughness: 0.36,
      roughnessMap: brushedTex,
    });
    const matDarkAnodized = new THREE.MeshStandardMaterial({
      color: 0x131b26,
      metalness: 0.68,
      roughness: 0.48,
      roughnessMap: brushedTex,
    });
    const matBenchMatte = new THREE.MeshStandardMaterial({
      color: 0x0e141c,
      metalness: 0.08,
      roughness: 0.92,
      envMapIntensity: 0.25,
    });
    const matAluminum = new THREE.MeshStandardMaterial({
      color: 0xb2c2d2,
      metalness: 0.92,
      roughness: 0.2,
    });
    const matBrass = new THREE.MeshStandardMaterial({
      color: 0xc9a050,
      metalness: 0.88,
      roughness: 0.26,
    });
    const matOrangeAccent = new THREE.MeshStandardMaterial({
      color: 0xff7438,
      metalness: 0.62,
      roughness: 0.32,
    });
    const matCyanLed = new THREE.MeshStandardMaterial({
      color: 0x00d9f5,
      emissive: 0x00d9f5,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });
    const matOrangeLed = new THREE.MeshStandardMaterial({
      color: 0xff7438,
      emissive: 0xff7438,
      emissiveIntensity: 1.25,
      roughness: 0.2,
    });
    const matCable = new THREE.MeshStandardMaterial({
      color: 0x141a22,
      metalness: 0.15,
      roughness: 0.78,
    });
    const matPcb = new THREE.MeshStandardMaterial({
      map: pcbTex,
      roughness: 0.55,
      metalness: 0.18,
    });
    const matBenchShadow = new THREE.ShadowMaterial({ opacity: 0.45 });

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0x9bc4e8, 0x0d131c, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xeaf4ff, 2.0);
    keyLight.position.set(2.4, 3.8, 2.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 12;
    keyLight.shadow.camera.left = -2.0;
    keyLight.shadow.camera.right = 2.0;
    keyLight.shadow.camera.top = 2.0;
    keyLight.shadow.camera.bottom = -2.0;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x00d9f5, 0.95);
    rimLight.position.set(-2.6, 2.2, -2.4);
    scene.add(rimLight);

    const warmKick = new THREE.PointLight(0xff7438, 1.4, 5, 2);
    warmKick.position.set(1.2, 1.1, -1.1);
    scene.add(warmKick);

    // Optical Bench & Ground
    const root = new THREE.Group();
    scene.add(root);

    const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), matBenchShadow);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.001;
    shadowPlane.receiveShadow = true;
    root.add(shadowPlane);

    const benchPlate = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.06, 1.32), matBenchMatte);
    benchPlate.position.set(0.08, 0.03, 0.06);
    benchPlate.receiveShadow = true;
    benchPlate.castShadow = true;
    root.add(benchPlate);

    // Machined chamfer trim around bench
    const benchTrim = new THREE.Mesh(new THREE.BoxGeometry(1.77, 0.015, 1.34), matDarkAnodized);
    benchTrim.position.set(0.08, 0.055, 0.06);
    root.add(benchTrim);

    // Instanced M6 grid holes on optical bench
    const holeGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.004, 12);
    const holeMat = new THREE.MeshStandardMaterial({ color: 0x05080c, metalness: 0.2, roughness: 0.9 });
    const holes = new THREE.InstancedMesh(holeGeo, holeMat, 64);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let gx = 0; gx < 8; gx++) {
      for (let gz = 0; gz < 8; gz++) {
        dummy.position.set(-0.62 + gx * 0.2, 0.062, -0.44 + gz * 0.145);
        dummy.updateMatrix();
        holes.setMatrixAt(idx++, dummy.matrix);
      }
    }
    root.add(holes);

    // PCB Test Fixture (front-right of arm base)
    const pcbGroup = new THREE.Group();
    pcbGroup.position.set(0.42, 0.06, 0.28);
    pcbGroup.rotation.y = -0.28;
    root.add(pcbGroup);

    // 4 Brass standoffs
    const standoffGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.05, 6);
    [[-0.22, -0.15], [0.22, -0.15], [-0.22, 0.15], [0.22, 0.15]].forEach(([sx, sz]) => {
      const st = new THREE.Mesh(standoffGeo, matBrass);
      st.position.set(sx, 0.025, sz);
      st.castShadow = true;
      pcbGroup.add(st);
    });

    const pcbBoard = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.014, 0.38), matPcb);
    pcbBoard.position.y = 0.055;
    pcbBoard.castShadow = true;
    pcbBoard.receiveShadow = true;
    pcbGroup.add(pcbBoard);

    // ESP32-style RF Shield on PCB
    const rfShield = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.024, 0.14), matAluminum);
    rfShield.position.set(-0.08, 0.074, -0.02);
    rfShield.castShadow = true;
    pcbGroup.add(rfShield);

    // USB-C Port
    const usbPort = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.022, 0.045), matAluminum);
    usbPort.position.set(-0.24, 0.072, 0.0);
    pcbGroup.add(usbPort);

    // Instanced Gold Header Pins (2 rows x 10)
    const pinGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.026, 6);
    const pins = new THREE.InstancedMesh(pinGeo, matBrass, 20);
    let pIdx = 0;
    for (let i = 0; i < 10; i++) {
      dummy.position.set(-0.14 + i * 0.032, 0.072, 0.14);
      dummy.updateMatrix();
      pins.setMatrixAt(pIdx++, dummy.matrix);
      dummy.position.set(-0.14 + i * 0.032, 0.072, -0.14);
      dummy.updateMatrix();
      pins.setMatrixAt(pIdx++, dummy.matrix);
    }
    pcbGroup.add(pins);

    // PCB Status LEDs
    const pcbLed1 = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.008, 0.01), matCyanLed);
    pcbLed1.position.set(0.14, 0.066, 0.04);
    pcbGroup.add(pcbLed1);
    const pcbLed2 = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.008, 0.01), matOrangeLed);
    pcbLed2.position.set(0.14, 0.066, 0.015);
    pcbGroup.add(pcbLed2);

    // --------------------------------------------------------
    // 6-AXIS ROBOTIC ARM HIERARCHY
    // --------------------------------------------------------
    const armOrigin = new THREE.Group();
    armOrigin.position.set(-0.26, 0.06, -0.12);
    root.add(armOrigin);

    // Base Flange (Lathe)
    const baseProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.24, 0.0),
      new THREE.Vector2(0.24, 0.028),
      new THREE.Vector2(0.20, 0.042),
      new THREE.Vector2(0.17, 0.042),
      new THREE.Vector2(0.17, 0.14),
      new THREE.Vector2(0.0, 0.14),
    ];
    const basePedestal = new THREE.Mesh(new THREE.LatheGeometry(baseProfile, 36), matDarkAnodized);
    basePedestal.castShadow = true;
    basePedestal.receiveShadow = true;
    armOrigin.add(basePedestal);

    // 8 Instanced Base Bolts
    const boltGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.014, 6);
    const bolts = new THREE.InstancedMesh(boltGeo, matAluminum, 8);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * 0.21, 0.034, Math.sin(a) * 0.21);
      dummy.updateMatrix();
      bolts.setMatrixAt(i, dummy.matrix);
    }
    armOrigin.add(bolts);

    // Joint 1: Turret Yaw
    const turretYaw = new THREE.Group();
    turretYaw.position.y = 0.14;
    turretYaw.rotation.y = 0.42;
    armOrigin.add(turretYaw);

    const turretRing = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.024, 36), matAluminum);
    turretRing.position.y = 0.012;
    turretRing.castShadow = true;
    turretYaw.add(turretRing);

    const turretBody = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.16, 0.14, 32), matTitanium);
    turretBody.position.y = 0.094;
    turretBody.castShadow = true;
    turretYaw.add(turretBody);

    // Shoulder Clevis Ears
    const earGeo = new THREE.BoxGeometry(0.055, 0.19, 0.16);
    const leftEar = new THREE.Mesh(earGeo, matTitanium);
    leftEar.position.set(0, 0.21, 0.105);
    leftEar.castShadow = true;
    turretYaw.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, matTitanium);
    rightEar.position.set(0, 0.21, -0.105);
    rightEar.castShadow = true;
    turretYaw.add(rightEar);

    // Joint 2: Shoulder Pitch
    const shoulderPivot = new THREE.Group();
    shoulderPivot.position.set(0, 0.24, 0);
    shoulderPivot.rotation.z = -0.36;
    turretYaw.add(shoulderPivot);

    const shoulderDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.29, 32), matDarkAnodized);
    shoulderDrum.rotation.x = Math.PI / 2;
    shoulderDrum.castShadow = true;
    shoulderPivot.add(shoulderDrum);

    const shoulderCap = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.31, 28), matAluminum);
    shoulderCap.rotation.x = Math.PI / 2;
    shoulderPivot.add(shoulderCap);

    // Upper Arm Twin Beams (0.58m length)
    const upperBeamGeo = new THREE.BoxGeometry(0.12, 0.58, 0.045);
    const upperBeamA = new THREE.Mesh(upperBeamGeo, matTitanium);
    upperBeamA.position.set(0, 0.29, 0.065);
    upperBeamA.castShadow = true;
    shoulderPivot.add(upperBeamA);

    const upperBeamB = new THREE.Mesh(upperBeamGeo, matTitanium);
    upperBeamB.position.set(0, 0.29, -0.065);
    upperBeamB.castShadow = true;
    shoulderPivot.add(upperBeamB);

    const upperSpine = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.46, 0.08), matDarkAnodized);
    upperSpine.position.set(0, 0.29, 0);
    upperSpine.castShadow = true;
    shoulderPivot.add(upperSpine);

    // Joint 3: Elbow Pitch
    const elbowPivot = new THREE.Group();
    elbowPivot.position.set(0, 0.58, 0);
    elbowPivot.rotation.z = -1.28;
    shoulderPivot.add(elbowPivot);

    const elbowDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.22, 32), matDarkAnodized);
    elbowDrum.rotation.x = Math.PI / 2;
    elbowDrum.castShadow = true;
    elbowPivot.add(elbowDrum);

    const elbowOrangeRing = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.022, 32), matOrangeAccent);
    elbowOrangeRing.rotation.x = Math.PI / 2;
    elbowOrangeRing.position.z = 0.09;
    elbowPivot.add(elbowOrangeRing);

    const elbowCap = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.235, 24), matAluminum);
    elbowCap.rotation.x = Math.PI / 2;
    elbowPivot.add(elbowCap);

    // Forearm Housing (0.48m length)
    const forearmBody = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.068, 0.46, 24), matTitanium);
    forearmBody.position.set(0, 0.24, 0);
    forearmBody.castShadow = true;
    elbowPivot.add(forearmBody);

    const forearmLedBar = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.14, 0.012), matCyanLed);
    forearmLedBar.position.set(0.058, 0.24, 0);
    elbowPivot.add(forearmLedBar);

    // Umbilical Cable along Forearm
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.07, -0.02, 0.08),
      new THREE.Vector3(-0.11, 0.12, 0.09),
      new THREE.Vector3(-0.09, 0.28, 0.05),
      new THREE.Vector3(-0.04, 0.44, 0.02),
    ]);
    const cableMesh = new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 24, 0.013, 10, false), matCable);
    cableMesh.castShadow = true;
    elbowPivot.add(cableMesh);

    // Joint 4 & 5: Wrist Pitch & Roll
    const wristPitchPivot = new THREE.Group();
    wristPitchPivot.position.set(0, 0.47, 0);
    wristPitchPivot.rotation.z = -0.45;
    elbowPivot.add(wristPitchPivot);

    const wristDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.11, 24), matDarkAnodized);
    wristDrum.rotation.x = Math.PI / 2;
    wristDrum.castShadow = true;
    wristPitchPivot.add(wristDrum);

    const wristRollPivot = new THREE.Group();
    wristRollPivot.position.set(0, 0.06, 0);
    wristPitchPivot.add(wristRollPivot);

    const wristCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.048, 0.055, 24), matAluminum);
    wristCollar.position.y = 0.025;
    wristCollar.castShadow = true;
    wristRollPivot.add(wristCollar);

    const wristLedRing = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.004, 10, 28), matCyanLed);
    wristLedRing.rotation.x = Math.PI / 2;
    wristLedRing.position.y = 0.052;
    wristRollPivot.add(wristLedRing);

    // Joint 6: Parallel Precision Gripper
    const gripperBase = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.036, 0.056), matDarkAnodized);
    gripperBase.position.y = 0.072;
    gripperBase.castShadow = true;
    wristRollPivot.add(gripperBase);

    const fingerGeo = new THREE.BoxGeometry(0.016, 0.085, 0.032);
    const leftFinger = new THREE.Mesh(fingerGeo, matAluminum);
    leftFinger.position.set(-0.042, 0.125, 0);
    leftFinger.castShadow = true;
    wristRollPivot.add(leftFinger);

    const rightFinger = new THREE.Mesh(fingerGeo, matAluminum);
    rightFinger.position.set(0.042, 0.125, 0);
    rightFinger.castShadow = true;
    wristRollPivot.add(rightFinger);

    // Pointer tracking state
    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      if (isDisposed) return;
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // IntersectionObserver & Visibility pause
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Animation loop
    const clock = new THREE.Clock();
    let readySignaled = false;

    const animate = () => {
      if (isDisposed) return;
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible || !isTabVisible) return;

      const t = clock.getElapsedTime();

      // Target poses by mode (probe aligns gripper directly above PCB test fixture)
      const isPickMode = presetRef.current === 'probe';
      const baseYawTarget = (isPickMode ? -0.54 : -0.34) + pointer.x * 0.12 + Math.sin(t * 0.45) * 0.035;
      const shoulderTarget = (isPickMode ? -0.46 : -0.28) + pointer.y * 0.05 + Math.sin(t * 0.6) * 0.02;
      const elbowTarget = (isPickMode ? -1.48 : -1.24) + Math.cos(t * 0.55) * 0.03;
      const wristPitchTarget = (isPickMode ? -0.82 : -0.58) - pointer.y * 0.06;

      turretYaw.rotation.y += (baseYawTarget - turretYaw.rotation.y) * 0.05;
      shoulderPivot.rotation.z += (shoulderTarget - shoulderPivot.rotation.z) * 0.05;
      elbowPivot.rotation.z += (elbowTarget - elbowPivot.rotation.z) * 0.05;
      wristPitchPivot.rotation.z += (wristPitchTarget - wristPitchPivot.rotation.z) * 0.05;
      wristRollPivot.rotation.y = Math.sin(t * 0.7) * 0.35;

      // Subtle gripper actuation
      const gripOffset = 0.032 + (Math.sin(t * 1.1) * 0.5 + 0.5) * 0.016;
      leftFinger.position.x = -gripOffset;
      rightFinger.position.x = gripOffset;

      controls.update();
      renderer.render(scene, camera);

      if (!readySignaled) {
        readySignaled = true;
        onReady?.();
      }
    };

    animate();

    return () => {
      isDisposed = true;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      controls.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
      brushedTex.dispose();
      pcbTex.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onReady, onContextLost]);

  return <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
};

export default RoboticArmCanvas;
