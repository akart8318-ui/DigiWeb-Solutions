import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * 3D extruded geometric DigiWeb Solutions emblem built with Three.js.
 * Recreates logo.jpeg in interactive 3D:
 * - Three beveled blocks (Interface, Orange Signal, Data)
 * - Sweeping beveled D arc (Marketing Reach)
 * - Concentric expanding signal pulse rings radiating from the orange block
 * - Smooth pointer parallax + scroll disassembly/spread choreography
 */
export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.1, 8.8);

    // Master sculpture group
    const master = new THREE.Group();
    scene.add(master);

    // Studio lighting tuned for Cream canvas + Deep Navy & Signal Orange solids
    const ambient = new THREE.AmbientLight(0xf7f4ee, 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcbd5f0, 1.1);
    rimLight.position.set(-7, -3, -5);
    scene.add(rimLight);

    const signalLight = new THREE.PointLight(0xff5a1f, 3.8, 12);
    signalLight.position.set(-1.1, 0, 2.0);
    master.add(signalLight);

    // Shared materials from logo.jpeg palette
    const navyMat = new THREE.MeshStandardMaterial({
      color: 0x14213d,
      metalness: 0.32,
      roughness: 0.24,
    });

    const orangeMat = new THREE.MeshStandardMaterial({
      color: 0xff5a1f,
      emissive: 0xff5a1f,
      emissiveIntensity: 0.22,
      metalness: 0.18,
      roughness: 0.2,
    });

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.85,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 4,
      curveSegments: 48,
    };

    // Helper for rounded-corner square block
    const createBlockGeometry = (w: number, h: number, r: number) => {
      const shape = new THREE.Shape();
      const x = -w / 2;
      const y = -h / 2;
      shape.moveTo(x + r, y);
      shape.lineTo(x + w - r, y);
      shape.quadraticCurveTo(x + w, y, x + w, y + r);
      shape.lineTo(x + w, y + h - r);
      shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      shape.lineTo(x + r, y + h);
      shape.quadraticCurveTo(x, y + h, x, y + h - r);
      shape.lineTo(x, y + r);
      shape.quadraticCurveTo(x, y, x + r, y);
      const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geo.center();
      return geo;
    };

    // 1. Three stacked logo blocks (Interface, Orange Signal, Data)
    const blockGeo = createBlockGeometry(0.95, 0.95, 0.08);
    const blockTop = new THREE.Mesh(blockGeo, navyMat);
    blockTop.position.set(-1.32, 1.24, 0);

    const blockMid = new THREE.Mesh(blockGeo, orangeMat);
    blockMid.position.set(-1.32, 0, 0.08);

    const blockBot = new THREE.Mesh(blockGeo, navyMat);
    blockBot.position.set(-1.32, -1.24, 0);

    master.add(blockTop, blockMid, blockBot);

    // 2. Sweeping semicircular D arc (Marketing Reach)
    const outerR = 1.72;
    const innerR = 0.86;
    const flatX = -0.35;
    const centerX = 0.08;

    const arcShape = new THREE.Shape();
    arcShape.moveTo(flatX, outerR);
    arcShape.lineTo(centerX, outerR);
    arcShape.absarc(centerX, 0, outerR, Math.PI / 2, -Math.PI / 2, true);
    arcShape.lineTo(flatX, -outerR);
    arcShape.lineTo(flatX, -innerR);
    arcShape.lineTo(centerX, -innerR);
    arcShape.absarc(centerX, 0, innerR, -Math.PI / 2, Math.PI / 2, false);
    arcShape.lineTo(flatX, innerR);
    arcShape.closePath();

    const arcGeo = new THREE.ExtrudeGeometry(arcShape, extrudeSettings);
    // Center along Z only so X/Y stay aligned with the three blocks
    arcGeo.computeBoundingBox();
    const arcBox = arcGeo.boundingBox;
    if (arcBox) {
      arcGeo.translate(0, 0, -(arcBox.max.z + arcBox.min.z) / 2);
    }
    const arcMesh = new THREE.Mesh(arcGeo, navyMat);
    arcMesh.position.set(0.08, 0, 0);
    master.add(arcMesh);

    // 3. Expanding 3D signal pulse rings radiating from the Orange Signal block
    const pulseGeo = new THREE.TorusGeometry(1.0, 0.022, 12, 80);
    const pulseMats: THREE.MeshBasicMaterial[] = [];
    const pulseMeshes: THREE.Mesh[] = [];

    for (let i = 0; i < 3; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xff5a1f,
        transparent: true,
        opacity: 0.4,
      });
      const mesh = new THREE.Mesh(pulseGeo, mat);
      mesh.position.set(-1.32, 0, -0.35);
      pulseMats.push(mat);
      pulseMeshes.push(mesh);
      master.add(mesh);
    }

    // 4. Subtle navy orbit ring behind the emblem for architectural depth
    const orbitGeo = new THREE.TorusGeometry(2.85, 0.015, 10, 120);
    const orbitMat = new THREE.MeshBasicMaterial({
      color: 0x14213d,
      transparent: true,
      opacity: 0.16,
    });
    const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitRing.rotation.x = Math.PI * 0.4;
    orbitRing.rotation.y = -Math.PI * 0.12;
    master.add(orbitRing);

    // Small orange orbiting signal beacon
    const beaconGeo = new THREE.SphereGeometry(0.09, 18, 18);
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff5a1f });
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.position.set(2.85, 0, 0);
    orbitRing.add(beacon);

    // Pointer + Scroll tracking
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let scrollFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetPointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handleScroll = () => {
      scrollFactor = Math.min(Math.max(window.scrollY / Math.max(window.innerHeight, 1), 0), 1.4);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Responsive sizing
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      if (width <= 0 || height <= 0) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    // Initial resting angle showing the beveled 3D extrusion clearly
    master.rotation.set(0.12, -0.34, 0.02);

    let rafId = 0;
    const clock = new THREE.Clock();

    if (prefersReducedMotion) {
      pulseMeshes.forEach((m, i) => {
        const s = 1.05 + i * 0.55;
        m.scale.set(s, s, 1);
        pulseMats[i].opacity = 0.22 - i * 0.06;
      });
      renderer.render(scene, camera);
    } else {
      const animate = () => {
        rafId = window.requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        currentPointer.x += (targetPointer.x - currentPointer.x) * 0.06;
        currentPointer.y += (targetPointer.y - currentPointer.y) * 0.06;

        // Smooth 3D showcase drift + pointer tilt + scroll rotation
        master.rotation.y = -0.32 + Math.sin(t * 0.55) * 0.16 + currentPointer.x * 0.42 + scrollFactor * 0.5;
        master.rotation.x = 0.1 + Math.cos(t * 0.42) * 0.07 + currentPointer.y * 0.24;
        master.position.y = Math.sin(t * 0.85) * 0.1;

        // Subtle kinetic breathing & scroll separation of logo components
        const breathe = Math.sin(t * 1.4) * 0.04;
        const spread = scrollFactor * 0.45;

        blockTop.position.set(-1.32 - spread * 0.45, 1.24 + breathe + spread * 0.35, spread * 0.3);
        blockMid.position.set(-1.32 - spread * 0.25, 0, 0.12 + Math.sin(t * 2.1) * 0.08 + spread * 0.65);
        blockBot.position.set(-1.32 - spread * 0.45, -1.24 - breathe - spread * 0.35, spread * 0.3);
        arcMesh.position.set(0.08 + spread * 0.55, 0, -spread * 0.2);

        // Expand concentric broadcast signal rings from the orange block
        pulseMeshes.forEach((mesh, idx) => {
          const phase = ((t * 0.42 + idx / 3) % 1);
          const scale = 0.6 + phase * 2.9;
          mesh.scale.set(scale, scale, 1);
          pulseMats[idx].opacity = (1 - phase) * 0.38;
        });

        // Orbit beacon
        orbitRing.rotation.z = t * 0.48;

        renderer.render(scene, camera);
      };
      animate();
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();

      blockGeo.dispose();
      arcGeo.dispose();
      pulseGeo.dispose();
      orbitGeo.dispose();
      beaconGeo.dispose();
      navyMat.dispose();
      orangeMat.dispose();
      orbitMat.dispose();
      beaconMat.dispose();
      pulseMats.forEach((m) => m.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="h-full w-full select-none pointer-events-none"
    />
  );
}
