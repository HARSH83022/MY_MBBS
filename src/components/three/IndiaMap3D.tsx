'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { INDIA_HUBS, IndiaMedicalHub } from '@/data/india-medical-hubs';
import { useTheme } from '@/components/theme/ThemeContext';
import { MapPin, Navigation, Compass } from 'lucide-react';

interface IndiaMap3DProps {
  activeHubId: string;
  onSelectHub?: (hubId: string) => void;
  className?: string;
}

// Flat projection constants centered on India
const S = 0.32;
const COS_LAT = Math.cos((22.58 * Math.PI) / 180);
const CENTER_LNG = 82.78;
const CENTER_LAT = 22.58;

function geoToFlat3D(lng: number, lat: number, z = 0.42): THREE.Vector3 {
  const x = (lng - CENTER_LNG) * S * COS_LAT;
  const y = (lat - CENTER_LAT) * S;
  return new THREE.Vector3(x, y, z);
}

// Check point in 2D polygon
function isPointInPoly(pt: [number, number], vs: [number, number][]): boolean {
  const x = pt[0], y = pt[1];
  let inside = false;
  for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
    const xi = vs[i][0], yi = vs[i][1];
    const xj = vs[j][0], yj = vs[j][1];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

// Circular antialiased dot particle texture
function createCircularDotTexture(): THREE.Texture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.48, 'rgba(255, 255, 255, 0.98)');
  gradient.addColorStop(0.82, 'rgba(255, 255, 255, 0.42)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(64, 64, 60, 0, Math.PI * 2);
  ctx.fill();
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

// Crisp 3D canvas sprite badge for state abbreviation
function createStateSprite(stateCode: string, isDark: boolean): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = isDark ? 'rgba(11, 17, 32, 0.88)' : 'rgba(255, 255, 255, 0.92)';
  ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.75)' : 'rgba(37, 99, 235, 0.75)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(8, 8, 112, 48, 12);
  } else {
    ctx.rect(8, 8, 112, 48);
  }
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = isDark ? '#38bdf8' : '#1d4ed8';
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(stateCode, 64, 32);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  const spriteMat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
  });
  const sprite = new THREE.Sprite(spriteMat);
  sprite.scale.set(0.65, 0.32, 1);
  return sprite;
}

export default function IndiaMap3D({ activeHubId, onSelectHub, className = '' }: IndiaMap3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredHub, setHoveredHub] = useState<IndiaMedicalHub | null>(null);

  const activeHub = INDIA_HUBS.find((h) => h.id === activeHubId) || INDIA_HUBS[0];

  // Traveling pointer positions in flat 3D space
  const currentPointerPos = useRef<THREE.Vector3>(
    geoToFlat3D(activeHub.lng, activeHub.lat, 0.52)
  );
  const targetPointerPos = useRef<THREE.Vector3>(
    geoToFlat3D(activeHub.lng, activeHub.lat, 0.52)
  );

  // Sync target pointer position on activeHub change — map stays rock steady!
  useEffect(() => {
    const hub = INDIA_HUBS.find((h) => h.id === activeHubId) || INDIA_HUBS[0];
    targetPointerPos.current = geoToFlat3D(hub.lng, hub.lat, 0.52);
  }, [activeHubId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 600;

    // 1. Scene
    const scene = new THREE.Scene();

    // 2. Camera: Angled isometric / 3D showcase perspective
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, -4.5, 12.2);
    camera.lookAt(0, 0.2, 0.2);

    // 3. Renderer with ACES Filmic Tone Mapping and transparent canvas
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 2), 3));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const dotTexture = createCircularDotTexture();

    // 4. Lights: Directional specular lighting to catch 3D extruded edges
    const ambientLight = new THREE.AmbientLight(isDark ? 0x1e293b : 0xe2e8f0, 1.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(isDark ? 0x00d2ff : 0x2563eb, 3.0);
    dirLight1.position.set(6, 8, 10);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(isDark ? 0x818cf8 : 0x38bdf8, 2.0);
    dirLight2.position.set(-6, -6, 8);
    scene.add(dirLight2);

    // 5. World Pivot (Map stays centered; responds gently to mouse parallax)
    const mapPivot = new THREE.Group();
    mapPivot.position.set(0, 0, 0);
    scene.add(mapPivot);

    // Coordinate grid lattice floating underneath the 3D map
    const gridHelper = new THREE.GridHelper(
      16,
      24,
      isDark ? 0x1e293b : 0xcfd8dc,
      isDark ? 0x0f172a : 0xe2e8f0
    );
    gridHelper.rotation.x = Math.PI / 2;
    gridHelper.position.z = -0.05;
    mapPivot.add(gridHelper);

    // Group for India 3D Extrusion, Borders & Particle Mesh
    const indiaMeshGroup = new THREE.Group();
    mapPivot.add(indiaMeshGroup);

    // Fetch and construct detailed 3D Extruded India Map Model
    fetch('/data/focus-destinations.json')
      .then((r) => r.json())
      .then((data) => {
        const rawCoords = data?.india?.coordinates?.[0]?.[0];
        if (!rawCoords || rawCoords.length < 10) return;

        // Sample points for high performance & silky smooth 60fps beveling
        const sampled = rawCoords.filter(
          (_: any, i: number) => i % 2 === 0 || i === rawCoords.length - 1
        );

        // Convert coordinates to 2D Shape
        const shape = new THREE.Shape();
        const polyPoints2D: [number, number][] = [];
        const borderPoints3D: THREE.Vector3[] = [];
        const outerGlowPoints3D: THREE.Vector3[] = [];

        sampled.forEach(([lng, lat]: [number, number], i: number) => {
          const v = geoToFlat3D(lng, lat, 0.42);
          polyPoints2D.push([v.x, v.y]);
          borderPoints3D.push(new THREE.Vector3(v.x, v.y, 0.43));
          outerGlowPoints3D.push(new THREE.Vector3(v.x * 1.012, v.y * 1.012, 0.435));

          if (i === 0) shape.moveTo(v.x, v.y);
          else shape.lineTo(v.x, v.y);
        });

        // 5a. Extruded 3D Base Slab (Pedestal with beveled top edges)
        const extrudeSettings = {
          depth: 0.38,
          bevelEnabled: true,
          bevelSegments: 3,
          steps: 1,
          bevelSize: 0.035,
          bevelThickness: 0.035,
        };
        const extrudeGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
        const extrudeMat = new THREE.MeshStandardMaterial({
          color: isDark ? 0x0a101d : 0xf1f5f9,
          roughness: 0.35,
          metalness: 0.25,
          flatShading: false,
        });
        const extrudeMesh = new THREE.Mesh(extrudeGeo, extrudeMat);
        indiaMeshGroup.add(extrudeMesh);

        // 5b. Glowing Boundary Vector Lines (Cyan/Electric Blue)
        const boundaryGeo = new THREE.BufferGeometry().setFromPoints(borderPoints3D);
        const boundaryMat = new THREE.LineBasicMaterial({
          color: isDark ? 0x00d2ff : 0x2563eb,
          linewidth: 3,
          transparent: true,
          opacity: 1.0,
        });
        const boundaryLine = new THREE.Line(boundaryGeo, boundaryMat);
        indiaMeshGroup.add(boundaryLine);

        // Ambient outer glow line
        const glowGeo = new THREE.BufferGeometry().setFromPoints(outerGlowPoints3D);
        const glowMat = new THREE.LineBasicMaterial({
          color: isDark ? 0x38bdf8 : 0x60a5fa,
          transparent: true,
          opacity: isDark ? 0.45 : 0.3,
          blending: THREE.AdditiveBlending,
        });
        const glowLine = new THREE.Line(glowGeo, glowMat);
        indiaMeshGroup.add(glowLine);

        // 5c. Dense Topographic Particle Dot-Matrix across the top face of India
        const gridPoints: number[] = [];
        const gridColors: number[] = [];
        const step = 0.22;

        for (let x = -4.3; x <= 4.3; x += step) {
          for (let y = -4.7; y <= 4.7; y += step) {
            if (isPointInPoly([x, y], polyPoints2D)) {
              // Subtle northern elevation for Himalayan relief
              const elevation = y > 2.0 ? 0.42 + (y - 2.0) * 0.08 : 0.42;
              gridPoints.push(x, y, elevation);

              if (isDark) {
                // Slate cyan gradient
                gridColors.push(0.22, 0.74, 0.98);
              } else {
                // Royal cobalt
                gridColors.push(0.15, 0.45, 0.88);
              }
            }
          }
        }

        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPoints, 3));
        pGeo.setAttribute('color', new THREE.Float32BufferAttribute(gridColors, 3));

        const pMat = new THREE.PointsMaterial({
          size: isDark ? 0.16 : 0.14,
          map: dotTexture,
          transparent: true,
          opacity: isDark ? 0.85 : 0.7,
          vertexColors: true,
          blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
          depthWrite: false,
        });
        const pMesh = new THREE.Points(pGeo, pMat);
        indiaMeshGroup.add(pMesh);

        // Soft additive aura glow points
        const auraMat = new THREE.PointsMaterial({
          color: isDark ? 0x00d2ff : 0x60a5fa,
          size: isDark ? 0.36 : 0.28,
          map: dotTexture,
          transparent: true,
          opacity: isDark ? 0.3 : 0.18,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const auraMesh = new THREE.Points(pGeo, auraMat);
        indiaMeshGroup.add(auraMesh);
      })
      .catch(() => {});

    // 6. State Medical Hub Beacons in Flat 3D Space
    const stateHubMeshes: { id: string; group: THREE.Group; hub: IndiaMedicalHub }[] = [];

    INDIA_HUBS.forEach((hub) => {
      const hubGroup = new THREE.Group();
      const posOnSurface = geoToFlat3D(hub.lng, hub.lat, 0.43);
      const posBeaconTip = new THREE.Vector3(posOnSurface.x, posOnSurface.y, 1.3);

      // Surface radar ring
      const ringGeo = new THREE.RingGeometry(0.12, 0.24, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: isDark ? 0x38bdf8 : 0x2563eb,
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(posOnSurface);
      hubGroup.add(ringMesh);

      // Central core dot
      const coreGeo = new THREE.CircleGeometry(0.09, 16);
      const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.position.set(posOnSurface.x, posOnSurface.y, 0.435);
      hubGroup.add(coreMesh);

      // Vertical altitude laser light pillar
      const lineGeo = new THREE.BufferGeometry().setFromPoints([posOnSurface, posBeaconTip]);
      const lineMat = new THREE.LineBasicMaterial({
        color: isDark ? 0x00d2ff : 0x1d4ed8,
        transparent: true,
        opacity: 0.85,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      hubGroup.add(line);

      // Rotating crystal diamond marker at beacon tip
      const diamondGeo = new THREE.OctahedronGeometry(0.09);
      const diamondMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0x00d2ff : 0x2563eb,
        emissive: isDark ? 0x0284c7 : 0x1d4ed8,
        emissiveIntensity: 0.9,
        roughness: 0.2,
      });
      const diamondMesh = new THREE.Mesh(diamondGeo, diamondMat);
      diamondMesh.position.copy(posBeaconTip);
      hubGroup.add(diamondMesh);

      // Floating state code badge sprite ([KA], [MH], [DL], etc.)
      const badgeSprite = createStateSprite(hub.stateCode, isDark);
      badgeSprite.position.set(posOnSurface.x, posOnSurface.y, 1.7);
      hubGroup.add(badgeSprite);

      mapPivot.add(hubGroup);
      stateHubMeshes.push({ id: hub.id, group: hubGroup, hub });
    });

    // 7. The Traveling Pointer & Reticle (Smoothly flies to states without moving the map!)
    const pointerGroup = new THREE.Group();
    const initialPos = geoToFlat3D(activeHub.lng, activeHub.lat, 0.52);
    pointerGroup.position.copy(initialPos);

    // Reticle ring
    const reticleRingGeo = new THREE.RingGeometry(0.32, 0.4, 32);
    const reticleRingMat = new THREE.MeshBasicMaterial({
      color: 0x00d2ff,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
    });
    const reticleRing = new THREE.Mesh(reticleRingGeo, reticleRingMat);
    pointerGroup.add(reticleRing);

    // Crosshairs
    const crossPoints = [
      new THREE.Vector3(-0.48, 0, 0),
      new THREE.Vector3(0.48, 0, 0),
      new THREE.Vector3(0, -0.48, 0),
      new THREE.Vector3(0, 0.48, 0),
    ];
    const crossGeo = new THREE.BufferGeometry().setFromPoints(crossPoints);
    const crossMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.9,
    });
    const crossLine = new THREE.LineSegments(crossGeo, crossMat);
    pointerGroup.add(crossLine);

    // Downward focal laser light cone
    const coneGeo = new THREE.ConeGeometry(0.32, 0.55, 16, 1, true);
    coneGeo.rotateX(-Math.PI / 2);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0x00d2ff,
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coneMesh = new THREE.Mesh(coneGeo, coneMat);
    coneMesh.position.z = -0.28;
    pointerGroup.add(coneMesh);

    mapPivot.add(pointerGroup);

    // Surface Ripple Shockwave
    const rippleGeo = new THREE.RingGeometry(0.12, 0.8, 32);
    const rippleMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x00d2ff : 0x2563eb,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const rippleMesh = new THREE.Mesh(rippleGeo, rippleMat);
    rippleMesh.position.copy(initialPos);
    mapPivot.add(rippleMesh);

    // 8. Subtle Mouse Parallax (Tilts map gently without spinning or displacing it)
    const targetParallax = { x: 0, y: 0 };
    const currentParallax = { x: 0, y: 0 };

    const raycaster = new THREE.Raycaster();
    const mouseVector = new THREE.Vector2();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseVector.set(x, y);
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });

      // Subtle tilt: max ±0.06 radians
      targetParallax.x = x * 0.06;
      targetParallax.y = -y * 0.05;

      raycaster.setFromCamera(mouseVector, camera);
      const intersects = raycaster.intersectObjects(
        stateHubMeshes.map((sh) => sh.group),
        true
      );

      if (intersects.length > 0) {
        let parentGroup: THREE.Object3D | null = intersects[0].object;
        while (parentGroup && !parentGroup.userData.hubId && parentGroup.parent) {
          parentGroup = parentGroup.parent;
        }
        const match = stateHubMeshes.find((sh) => sh.group.uuid === parentGroup?.uuid);
        if (match) {
          setHoveredHub(match.hub);
          container.style.cursor = 'pointer';
          return;
        }
      }
      setHoveredHub(null);
      container.style.cursor = 'default';
    };

    const handleClick = () => {
      if (hoveredHub && onSelectHub) {
        onSelectHub(hoveredHub.id);
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('click', handleClick);

    // 9. Animation Loop: Smooth Pointer-Only Flight across the Map
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Subtle parallax interpolation (map stays firmly in place)
      currentParallax.x += (targetParallax.x - currentParallax.x) * 0.05;
      currentParallax.y += (targetParallax.y - currentParallax.y) * 0.05;
      mapPivot.rotation.y = currentParallax.x;
      mapPivot.rotation.x = currentParallax.y;

      // Smooth Traveling Pointer movement across India (Map DOES NOT rotate!)
      currentPointerPos.current.lerp(targetPointerPos.current, 0.055);
      const dist = currentPointerPos.current.distanceTo(targetPointerPos.current);

      // Parabolic flight arc during transit (lifts off map slab into 3D space)
      const flightArc = Math.sin(Math.min(dist * 0.5, Math.PI)) * 0.95;
      pointerGroup.position.set(
        currentPointerPos.current.x,
        currentPointerPos.current.y,
        0.52 + flightArc
      );
      reticleRing.rotation.z = elapsedTime * 1.4;

      // Surface Ripple Shockwave pulses at target destination
      rippleMesh.position.set(
        targetPointerPos.current.x,
        targetPointerPos.current.y,
        0.435
      );
      const rippleCycle = (elapsedTime % 1.4) / 1.4;
      const rippleScale = 1 + rippleCycle * 2.4;
      rippleMesh.scale.set(rippleScale, rippleScale, 1);
      rippleMat.opacity = Math.max(0, 0.75 - rippleCycle * 0.75);

      // Spin beacon diamond tips
      stateHubMeshes.forEach((sh) => {
        const diamond = sh.group.children[3];
        if (diamond) {
          diamond.rotation.y = elapsedTime * 1.5;
          diamond.rotation.z = elapsedTime * 0.8;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // 10. Window Resize Handler
    const handleResize = () => {
      if (!container || !camera || !renderer) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight || 600;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);

    // 11. Cleanup
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('click', handleClick);

      scene.traverse((obj) => {
        if ((obj as any).geometry) (obj as any).geometry.dispose();
        if ((obj as any).material) {
          if (Array.isArray((obj as any).material)) {
            (obj as any).material.forEach((m: any) => m.dispose());
          } else {
            (obj as any).material.dispose();
          }
        }
      });
      renderer.dispose();
      container.innerHTML = '';
    };
  }, [isDark, onSelectHub, hoveredHub]);

  return (
    <div className={`relative w-full h-[540px] sm:h-[600px] md:h-[660px] select-none ${className}`}>
      {/* Free Unboxed Three.js Mount */}
      <div ref={containerRef} className="w-full h-full cursor-default" />

      {/* Floating Coordinate HUD Header */}
      <div className="absolute top-2 right-4 z-10 flex flex-col gap-1.5 pointer-events-none">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/85 dark:bg-slate-900/85 backdrop-blur-md px-3.5 py-1 text-xs font-semibold text-navy dark:text-blue-200 border border-slate-200/80 dark:border-white/10 shadow-soft-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="font-mono text-[11px] tracking-wide uppercase text-primary">STATE RADAR</span>
          <span className="text-slate-300 dark:text-slate-600">|</span>
          <span className="font-mono font-medium">{activeHub.coordinates}</span>
        </div>
      </div>

      {/* Dynamic Hover Tooltip */}
      {hoveredHub && (
        <div
          className="absolute z-20 pointer-events-none transform -translate-x-1/2 -translate-y-full mb-3 rounded-lg bg-navy/95 dark:bg-slate-900/95 text-white text-xs px-3 py-2 shadow-xl border border-white/15 backdrop-blur-md transition-opacity duration-150"
          style={{ left: mousePos.x, top: mousePos.y }}
        >
          <div className="font-semibold text-sky-400 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            {hoveredHub.name} ({hoveredHub.stateCode})
          </div>
          <div className="text-[11px] text-slate-300 mt-0.5">
            {hoveredHub.totalColleges} Colleges · {hoveredHub.totalSeats.toLocaleString('en-IN')} MBBS Seats
          </div>
          <div className="text-[10px] text-emerald-400 font-mono mt-0.5">
            Click to fly pointer here
          </div>
        </div>
      )}

      {/* State Beacon Guide Pill (Bottom) */}
      <div className="absolute bottom-2 right-4 z-10 hidden sm:flex items-center gap-2 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-3.5 py-1 text-[11px] text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-white/10 shadow-sm">
        <Compass className="w-3.5 h-3.5 text-primary" />
        <span>Click any beacon or state chip to fly pointer</span>
      </div>
    </div>
  );
}
