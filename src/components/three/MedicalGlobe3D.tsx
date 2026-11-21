'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ShieldCheck, ChevronRight, MapPin } from 'lucide-react';
import Link from 'next/link';

export interface FocusDestination {
  id: string;
  name: string;
  country: string;
  coordinates: string; // e.g. "20.6° N · 78.9° E"
  lat: number;
  lng: number;
  journeyKind: 'india' | 'abroad';
  annualFee: string;
  totalEstimatedFee: string;
  hospitalBeds: string;
  regulatoryStandard: string;
  flightTime: string;
  intakeMonth: string;
  indianMess: boolean;
  linkUrl: string;
  description: string;
}

export const DESTINATIONS: FocusDestination[] = [
  {
    id: 'india',
    name: 'India',
    country: 'India',
    coordinates: '20.6° N · 78.9° E',
    lat: 20.5937,
    lng: 78.9629,
    journeyKind: 'india',
    annualFee: '₹13,610 (Govt) / ₹10.9L (Pvt)',
    totalEstimatedFee: '₹61K (Govt) – ₹49L (Pvt)',
    hospitalBeds: '1,150 – 1,850 Attached Teaching Beds',
    regulatoryStandard: 'NMC & State DME Approved',
    flightTime: 'Domestic Hub (Zero Visa)',
    intakeMonth: 'MCC & State Rounds (Aug–Oct)',
    indianMess: true,
    linkUrl: '/mbbs-in-india',
    description: 'De-mystifying State Quota (85%) vs All India Quota (15%) with transparent service bond audits and verified government/private seat fees.',
  },
  {
    id: 'russia',
    name: 'Russia',
    country: 'Russia',
    coordinates: '55.8° N · 37.6° E',
    lat: 55.7558,
    lng: 37.6173,
    journeyKind: 'abroad',
    annualFee: '$4,500/yr (₹3.83 Lakh)',
    totalEstimatedFee: '$27,000 Total (₹23.0 Lakh)',
    hospitalBeds: '2,800+ Clinical Hospital Beds',
    regulatoryStandard: 'WHO Recognized & Bilateral Accord',
    flightTime: '6h 30m Direct Flight from New Delhi',
    intakeMonth: 'September Intake',
    indianMess: true,
    linkUrl: '/mbbs-abroad',
    description: 'Historic state medical universities with European clinical affiliations, dual-language anatomy theaters, and established Indian student hostels.',
  },
  {
    id: 'georgia',
    name: 'Georgia',
    country: 'Georgia',
    coordinates: '41.7° N · 44.8° E',
    lat: 41.7151,
    lng: 44.8271,
    journeyKind: 'abroad',
    annualFee: '$5,500/yr (₹4.68 Lakh)',
    totalEstimatedFee: '$33,000 Total (₹28.1 Lakh)',
    hospitalBeds: '1,600+ European Accredited Beds',
    regulatoryStandard: 'WFME & NMC 2021 Gazette Compliant',
    flightTime: '6h 15m (1 stop via Dubai/Sharjah)',
    intakeMonth: 'March & September Intakes',
    indianMess: true,
    linkUrl: '/mbbs-abroad',
    description: 'European credit transfer system (ECTS) aligned medical curriculum with high USMLE Step-1 passing rates and Mediterranean living standards.',
  },
  {
    id: 'kazakhstan',
    name: 'Kazakhstan',
    country: 'Kazakhstan',
    coordinates: '43.2° N · 76.9° E',
    lat: 43.222,
    lng: 76.8512,
    journeyKind: 'abroad',
    annualFee: '$4,200/yr (₹3.57 Lakh)',
    totalEstimatedFee: '$24,360 Total (₹20.7 Lakh)',
    hospitalBeds: '2,400+ Beds in 8 Hospital Complexes',
    regulatoryStandard: 'WHO & NMC 2021 Compliant (54m+12m)',
    flightTime: '3h 40m Direct Flight from New Delhi',
    intakeMonth: 'September Intake',
    indianMess: true,
    linkUrl: '/mbbs-abroad',
    description: 'Premier national university hub in Almaty offering 100% English medium MBBS, dedicated Indian catering, and rapid 3.5-hour flight connectivity.',
  },
  {
    id: 'philippines',
    name: 'Philippines',
    country: 'Philippines',
    coordinates: '10.3° N · 123.9° E',
    lat: 10.3157,
    lng: 123.8854,
    journeyKind: 'abroad',
    annualFee: '$4,000/yr (₹3.40 Lakh)',
    totalEstimatedFee: '$23,200 Total (₹19.7 Lakh)',
    hospitalBeds: '1,200+ Metro Tertiary Beds',
    regulatoryStandard: 'CHED & WHO Recognized',
    flightTime: '7h 30m Flight',
    intakeMonth: 'August / October Intakes',
    indianMess: true,
    linkUrl: '/mbbs-abroad',
    description: 'US-pattern problem-based clinical curriculum taught in 100% native English environment with familiar tropical climate and hands-on patient clerkship.',
  },
  {
    id: 'uzbekistan',
    name: 'Uzbekistan',
    country: 'Uzbekistan',
    coordinates: '41.3° N · 69.2° E',
    lat: 41.2995,
    lng: 69.2401,
    journeyKind: 'abroad',
    annualFee: '$3,800/yr (₹3.23 Lakh)',
    totalEstimatedFee: '$22,040 Total (₹18.7 Lakh)',
    hospitalBeds: '3,100+ Teaching Hospital Beds',
    regulatoryStandard: 'WHO Recognized & NMC Compliant',
    flightTime: '3h 05m Direct Flight from New Delhi',
    intakeMonth: 'September Intake',
    indianMess: true,
    linkUrl: '/mbbs-abroad',
    description: 'Centenary government medical academies in Tashkent with ultra-affordable living costs, massive attached hospital networks, and direct nonstop flights.',
  },
];

// Helper to convert Lat/Lng to 3D Cartesian coordinates
function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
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

// Pure helper: re-color the unified global dot matrix (extracted outside component — no closure deps)
function applyDotColors(
  geo: THREE.BufferGeometry,
  dots: (number | string)[][],
  selectedId: string,
  isDark: boolean,
) {
  const colorAttr = geo.getAttribute('color') as THREE.BufferAttribute;
  if (!colorAttr) return;
  const colors = colorAttr.array as Float32Array;

  const baseR = isDark ? 0.28 : 0.55;
  const baseG = isDark ? 0.38 : 0.62;
  const baseB = isDark ? 0.52 : 0.70;

  const compR = isDark ? 0.22 : 0.11;
  const compG = isDark ? 0.74 : 0.41;
  const compB = isDark ? 0.98 : 0.95;

  const actR = isDark ? 0.55 : 0.00;
  const actG = isDark ? 0.78 : 0.30;
  const actB = isDark ? 1.00 : 0.90;

  for (let i = 0; i < dots.length; i++) {
    const country = dots[i][2];
    let r = baseR, g = baseG, b = baseB;

    if (country) {
      if (country === selectedId) {
        r = actR; g = actG; b = actB;
      } else {
        r = compR; g = compG; b = compB;
      }
    }

    colors[i * 3] = r;
    colors[i * 3 + 1] = g;
    colors[i * 3 + 2] = b;
  }

  colorAttr.needsUpdate = true;
}

interface CountryHighlightData {
  id: string;
  boundaryLines: THREE.Line[];
  boundaryMat: THREE.LineBasicMaterial;
  dotMesh: THREE.Points | null;
  dotMat: THREE.PointsMaterial | null;
  auraMesh: THREE.Points | null;
  auraMat: THREE.PointsMaterial | null;
}

// Pre-builds geometries and materials for all focus destinations once
function buildHighlights(
  group: THREE.Group,
  geometries: Record<string, any>,
  countryDots: Record<string, number[][]>,
  dotTexture: THREE.Texture,
  selectedId: string,
  isDark: boolean,
): Record<string, CountryHighlightData> {
  while (group.children.length > 0) {
    const child = group.children[0] as any;
    if (child.geometry) child.geometry.dispose();
    if (child.material) {
      if (Array.isArray(child.material)) child.material.forEach((m: any) => m.dispose());
      else child.material.dispose();
    }
    group.remove(child);
  }

  const result: Record<string, CountryHighlightData> = {};
  const GLOBE_RADIUS = 7.5;

  DESTINATIONS.forEach((dest) => {
    const geom = geometries[dest.id];
    if (!geom) return;

    const isSelected = dest.id === selectedId;
    const gtype = geom.type;
    const rawCoords = geom.coordinates || [];
    const polys = gtype === 'Polygon' ? [rawCoords] : rawCoords;

    const highlightColor = isDark
      ? (isSelected ? 0x16A6B2 : 0x263F96)
      : (isSelected ? 0x004de6 : 0x1d68f2);

    const glowColor = isDark
      ? (isSelected ? 0x38bdf8 : 0x1d4ed8)
      : (isSelected ? 0x2563eb : 0x60a5fa);

    const blending = isDark ? THREE.AdditiveBlending : THREE.NormalBlending;

    // 1. Boundary lines
    const boundaryMat = new THREE.LineBasicMaterial({
      color: highlightColor,
      linewidth: isSelected ? 3.0 : 1.5,
      transparent: true,
      opacity: isSelected ? 1.0 : 0.75,
      blending,
    });

    const boundaryLines: THREE.Line[] = [];

    polys.forEach((poly: any) => {
      if (!poly || !poly[0]) return;
      const ring = poly[0];
      const linePoints: THREE.Vector3[] = [];

      for (let i = 0; i < ring.length; i++) {
        const lng = ring[i][0];
        const lat = ring[i][1];
        linePoints.push(latLngToVector3(lat, lng, GLOBE_RADIUS + 0.035));
      }

      if (linePoints.length >= 3) {
        const bGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
        const bLine = new THREE.Line(bGeo, boundaryMat);
        group.add(bLine);
        boundaryLines.push(bLine);
      }
    });

    // 2. High-Visibility Illuminated Interior Dots & Aura Glow
    let dotMesh: THREE.Points | null = null;
    let dotMat: THREE.PointsMaterial | null = null;
    let auraMesh: THREE.Points | null = null;
    let auraMat: THREE.PointsMaterial | null = null;

    const dots = countryDots[dest.id];
    if (dots && dots.length > 0) {
      const positions = new Float32Array(dots.length * 3);
      const R_DOT = GLOBE_RADIUS + 0.028;

      for (let i = 0; i < dots.length; i++) {
        const v = latLngToVector3(dots[i][0], dots[i][1], R_DOT);
        positions[i * 3] = v.x;
        positions[i * 3 + 1] = v.y;
        positions[i * 3 + 2] = v.z;
      }

      const dotGeo = new THREE.BufferGeometry();
      dotGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      dotMat = new THREE.PointsMaterial({
        color: highlightColor,
        size: isSelected ? 0.24 : 0.16,
        map: dotTexture,
        transparent: true,
        opacity: isSelected ? 1.0 : 0.85,
        blending,
        depthWrite: false,
      });
      dotMesh = new THREE.Points(dotGeo, dotMat);
      group.add(dotMesh);

      auraMat = new THREE.PointsMaterial({
        color: glowColor,
        size: isDark ? 0.44 : 0.38,
        map: dotTexture,
        transparent: true,
        opacity: isDark ? 0.35 : 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      auraMesh = new THREE.Points(dotGeo, auraMat);
      auraMesh.visible = isSelected;
      group.add(auraMesh);
    }

    result[dest.id] = {
      id: dest.id,
      boundaryLines,
      boundaryMat,
      dotMesh,
      dotMat,
      auraMesh,
      auraMat,
    };
  });

  return result;
}

// In-place dynamic styling update on country switch or theme toggle — zero geometry churn!
function updateHighlightStyles(
  highlights: Record<string, CountryHighlightData>,
  selectedId: string,
  isDark: boolean,
) {
  DESTINATIONS.forEach((dest) => {
    const item = highlights[dest.id];
    if (!item) return;

    const isSelected = dest.id === selectedId;

    const highlightColor = isDark
      ? (isSelected ? 0x60a5fa : 0x2563eb)
      : (isSelected ? 0x004de6 : 0x1d68f2);

    const glowColor = isDark
      ? (isSelected ? 0x38bdf8 : 0x1d4ed8)
      : (isSelected ? 0x2563eb : 0x60a5fa);

    const blending = isDark ? THREE.AdditiveBlending : THREE.NormalBlending;

    // Update boundary
    item.boundaryMat.color.setHex(highlightColor);
    item.boundaryMat.opacity = isSelected ? 1.0 : 0.75;
    item.boundaryMat.blending = blending;
    item.boundaryMat.needsUpdate = true;

    // Update dots
    if (item.dotMat) {
      item.dotMat.color.setHex(highlightColor);
      item.dotMat.size = isSelected ? 0.24 : 0.16;
      item.dotMat.opacity = isSelected ? 1.0 : 0.85;
      item.dotMat.blending = blending;
      item.dotMat.needsUpdate = true;
    }

    // Update aura
    if (item.auraMesh && item.auraMat) {
      item.auraMesh.visible = isSelected;
      item.auraMat.color.setHex(glowColor);
      item.auraMat.size = isDark ? 0.44 : 0.38;
      item.auraMat.opacity = isDark ? 0.35 : 0.22;
      item.auraMat.needsUpdate = true;
    }
  });
}

interface MedicalGlobe3DProps {
  activeDestinationId?: string;
  onDestinationChange?: (destination: FocusDestination) => void;
  scrollY?: number; // Scroll-driven horizon to full Earth reveal
  theme?: 'light' | 'dark';
}

export default function MedicalGlobe3D({
  activeDestinationId,
  onDestinationChange,
  scrollY = 0,
  theme = 'light',
}: MedicalGlobe3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedDest, setSelectedDest] = useState<FocusDestination>(() => {
    if (activeDestinationId) {
      const match = DESTINATIONS.find((d) => d.id === activeDestinationId);
      if (match) return match;
    }
    return DESTINATIONS[0]; // India
  });

  const [focusGeometries, setFocusGeometries] = useState<Record<string, any>>({});
  const focusGeometriesRef = useRef<Record<string, any>>({});
  const [focusCountryDots, setFocusCountryDots] = useState<Record<string, number[][]>>({});
  const focusCountryDotsRef = useRef<Record<string, number[][]>>({});
  const [landDotsData, setLandDotsData] = useState<(number | string)[][]>([]);
  const landDotsDataRef = useRef<(number | string)[][]>([]);
  const [bordersData, setBordersData] = useState<number[][][]>([]);
  const countryHighlightsMapRef = useRef<Record<string, CountryHighlightData>>({});

  // Sync prop changes
  useEffect(() => {
    if (activeDestinationId) {
      const match = DESTINATIONS.find((d) => d.id === activeDestinationId);
      if (match && match.id !== selectedDest.id) {
        setSelectedDest(match);
      }
    }
  }, [activeDestinationId, selectedDest.id]);

  // Load ALL data atomically via Promise.all — guarantees highlights on first paint
  useEffect(() => {
    Promise.all([
      fetch('/data/world-land-dots.json').then((r) => r.json()),
      fetch('/data/world-country-borders.json').then((r) => r.json()),
      fetch('/data/focus-destinations.json').then((r) => r.json()),
      fetch('/data/focus-country-dots.json').then((r) => r.json()),
    ])
      .then(([dots, borders, geoms, countryDots]) => {
        landDotsDataRef.current = dots;
        focusGeometriesRef.current = geoms;
        focusCountryDotsRef.current = countryDots;
        setLandDotsData(dots);
        setBordersData(borders);
        setFocusGeometries(geoms);
        setFocusCountryDots(countryDots);
      })
      .catch(() => {});
  }, []);

  // Three.js References
  const globePivotRef = useRef<THREE.Group | null>(null);
  const globeSpinGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  // Material & Geometry references for real-time light/dark theme switching & instant dot recoloring
  const baseCoreMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const gridMatRef = useRef<THREE.LineBasicMaterial | null>(null);
  const bordersMatRef = useRef<THREE.LineBasicMaterial | null>(null);
  const globalPointsMatRef = useRef<THREE.PointsMaterial | null>(null);
  const globalPointsGeoRef = useRef<THREE.BufferGeometry | null>(null);
  const atmosphereMatRef = useRef<THREE.ShaderMaterial | null>(null);

  // Targets for scroll-driven horizon reveal:
  const targetGlobeYRef = useRef<number>(-3.4);
  const targetCameraZRef = useRef<number>(17.2);

  // Angles for strict upright polar orientation:
  const targetAzimuthRef = useRef<number>(0);
  const currentAzimuthRef = useRef<number>(0);
  const targetPitchRef = useRef<number>(0.35);
  const currentPitchRef = useRef<number>(0.35);

  const countryHighlightGroupRef = useRef<THREE.Group | null>(null);

  // Shared dot texture (created once, reused everywhere — fixes GPU texture leak)
  const dotTextureRef = useRef<THREE.Texture | null>(null);

  // Interaction refs for auto-rotation + drag inertia
  const isDraggingRef = useRef(false);
  const lastInteractionTimeRef = useRef(0);
  const dragVelocityRef = useRef(0);

  // Calculate target rotation when selected country changes (Automatic alignment)
  useEffect(() => {
    const targetAzimuth = -((selectedDest.lng + 180) * (Math.PI / 180)) + Math.PI / 2;
    const targetPitch = Math.max(Math.min((selectedDest.lat * (Math.PI / 180)) * 0.75, 0.7), -0.2);

    targetAzimuthRef.current = targetAzimuth;
    targetPitchRef.current = targetPitch;
  }, [selectedDest]);

  // Scroll effect: Top half of globe -> Entire Earth reveal
  useEffect(() => {
    const progress = Math.min(Math.max(scrollY / 450, 0), 1);
    targetGlobeYRef.current = -3.4 + progress * 2.8; // -3.4 to -0.6
    targetCameraZRef.current = 17.2 + progress * 4.4; // 17.2 to 21.6
  }, [scrollY]);

  // applyDotColors is defined outside the component (pure function) — see above

  // Theme Sync effect: dynamically update Three.js scene colors between daylight & night mode
  useEffect(() => {
    const isDark = theme === 'dark';

    if (baseCoreMatRef.current) {
      baseCoreMatRef.current.color.setHex(isDark ? 0x16243B : 0xf8fafc);
    }
    if (gridMatRef.current) {
      gridMatRef.current.color.setHex(isDark ? 0x16A6B2 : 0xcbd5e1);
      gridMatRef.current.opacity = isDark ? 0.38 : 0.28;
    }
    if (bordersMatRef.current) {
      bordersMatRef.current.color.setHex(isDark ? 0x94A3B8 : 0x64748b);
      bordersMatRef.current.opacity = isDark ? 0.62 : 0.50;
      bordersMatRef.current.blending = isDark ? THREE.AdditiveBlending : THREE.NormalBlending;
      bordersMatRef.current.needsUpdate = true;
    }
    if (globalPointsMatRef.current) {
      globalPointsMatRef.current.blending = isDark ? THREE.AdditiveBlending : THREE.NormalBlending;
      globalPointsMatRef.current.opacity = isDark ? 0.88 : 0.65;
      globalPointsMatRef.current.size = isDark ? 0.16 : 0.13;
      globalPointsMatRef.current.needsUpdate = true;
    }
    if (globalPointsGeoRef.current && landDotsDataRef.current.length > 0) {
      applyDotColors(globalPointsGeoRef.current, landDotsDataRef.current, selectedDest.id, isDark);
    }
    if (countryHighlightsMapRef.current && Object.keys(countryHighlightsMapRef.current).length > 0) {
      updateHighlightStyles(countryHighlightsMapRef.current, selectedDest.id, isDark);
    }
    if (atmosphereMatRef.current) {
      atmosphereMatRef.current.visible = isDark;
    }
  }, [theme, selectedDest.id]);

  // Build and cache highlight country boundary outlines and illuminated interior dots
  useEffect(() => {
    if (!countryHighlightGroupRef.current) return;
    if (Object.keys(focusGeometries).length === 0) return;
    if (!dotTextureRef.current) dotTextureRef.current = createCircularDotTexture();
    countryHighlightsMapRef.current = buildHighlights(
      countryHighlightGroupRef.current,
      focusGeometries,
      focusCountryDots,
      dotTextureRef.current,
      selectedDest.id,
      theme === 'dark',
    );
  }, [focusGeometries, focusCountryDots]);

  // Main Three.js Scene Setup
  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 750;

    const scene = new THREE.Scene();

    // Perspective Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0, targetCameraZRef.current);
    cameraRef.current = camera;

    // High performance WebGL Renderer with alpha transparency
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      stencil: false,
    });
    renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 2), 3));
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const GLOBE_RADIUS = 7.5;
    const isDark = theme === 'dark';

    // Hierarchy for strict polar alignment:
    const worldPivot = new THREE.Group();
    worldPivot.position.y = targetGlobeYRef.current;
    globePivotRef.current = worldPivot;
    scene.add(worldPivot);

    const pitchGroup = new THREE.Group();
    pitchGroup.rotation.order = 'YXZ';
    worldPivot.add(pitchGroup);

    const spinGroup = new THREE.Group();
    globeSpinGroupRef.current = spinGroup;
    pitchGroup.add(spinGroup);

    // Initial orientation: align to selected destination
    const initAzimuth = -((selectedDest.lng + 180) * (Math.PI / 180)) + Math.PI / 2;
    const initPitch = (selectedDest.lat * (Math.PI / 180)) * 0.75;
    targetAzimuthRef.current = initAzimuth;
    currentAzimuthRef.current = initAzimuth;
    targetPitchRef.current = initPitch;
    currentPitchRef.current = initPitch;
    spinGroup.rotation.y = initAzimuth;
    pitchGroup.rotation.x = initPitch;

    // 1. Base Occlusion Sphere (Porcelain pearl in daylight, deep midnight obsidian in night mode)
    const baseCoreGeo = new THREE.SphereGeometry(GLOBE_RADIUS - 0.05, 96, 96);
    const baseCoreMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x16243B : 0xf8fafc,
    });
    baseCoreMatRef.current = baseCoreMat;
    const baseCoreMesh = new THREE.Mesh(baseCoreGeo, baseCoreMat);
    spinGroup.add(baseCoreMesh);

    // 2. Precision Coordinate Rings (Latitude circles & Longitude meridians)
    const gridMat = new THREE.LineBasicMaterial({
      color: isDark ? 0x16A6B2 : 0xcbd5e1,
      transparent: true,
      opacity: isDark ? 0.38 : 0.28,
    });
    gridMatRef.current = gridMat;
    [-60, -30, 0, 23.5, 30, 60].forEach((lat) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const ringR = GLOBE_RADIUS * Math.sin(phi);
      const ringY = GLOBE_RADIUS * Math.cos(phi);
      const ringPoints: THREE.Vector3[] = [];
      for (let i = 0; i <= 96; i++) {
        const theta = (i / 96) * Math.PI * 2;
        ringPoints.push(new THREE.Vector3(ringR * Math.cos(theta), ringY, ringR * Math.sin(theta)));
      }
      const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPoints);
      const ringLine = new THREE.Line(ringGeo, gridMat);
      spinGroup.add(ringLine);
    });

    // 3. World Country Boundaries (100% accurate vector outlines worldwide)
    const bordersGroup = new THREE.Group();
    spinGroup.add(bordersGroup);

    const bordersMat = new THREE.LineBasicMaterial({
      color: isDark ? 0x94A3B8 : 0x64748b,
      transparent: true,
      opacity: isDark ? 0.62 : 0.50,
      blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    bordersMatRef.current = bordersMat;

    const buildWorldBorders = (rings: number[][][]) => {
      if (rings.length === 0) return;
      let totalSegs = 0;
      rings.forEach((r) => {
        if (r.length >= 2) totalSegs += r.length - 1;
      });

      const positions = new Float32Array(totalSegs * 2 * 3);
      let idx = 0;
      const BORDER_R = GLOBE_RADIUS + 0.02;

      rings.forEach((ring) => {
        for (let i = 0; i < ring.length - 1; i++) {
          const v1 = latLngToVector3(ring[i][0], ring[i][1], BORDER_R);
          const v2 = latLngToVector3(ring[i + 1][0], ring[i + 1][1], BORDER_R);

          positions[idx++] = v1.x;
          positions[idx++] = v1.y;
          positions[idx++] = v1.z;

          positions[idx++] = v2.x;
          positions[idx++] = v2.y;
          positions[idx++] = v2.z;
        }
      });

      const bordersGeo = new THREE.BufferGeometry();
      bordersGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const bordersMesh = new THREE.LineSegments(bordersGeo, bordersMat);
      bordersGroup.add(bordersMesh);
    };

    if (bordersData.length > 0) {
      buildWorldBorders(bordersData);
    }

    // 4. Global Land Dot-Matrix Point Cloud with Dynamic Vertex Colors
    // Reuse the shared dot texture (created lazily once)
    if (!dotTextureRef.current) dotTextureRef.current = createCircularDotTexture();
    const dotTexture = dotTextureRef.current;
    const globalDotsGroup = new THREE.Group();
    spinGroup.add(globalDotsGroup);

    const globalPointsMat = new THREE.PointsMaterial({
      color: 0xffffff, // White so vertex colors render authentically
      size: isDark ? 0.16 : 0.13,
      map: dotTexture,
      transparent: true,
      opacity: isDark ? 0.88 : 0.65,
      vertexColors: true,
      blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
    });
    globalPointsMatRef.current = globalPointsMat;

    const buildGlobalPoints = (dots: (number | string)[][]) => {
      if (dots.length === 0) return;
      const positions = new Float32Array(dots.length * 3);
      const colors = new Float32Array(dots.length * 3);

      for (let i = 0; i < dots.length; i++) {
        const lat = Number(dots[i][0]);
        const lng = Number(dots[i][1]);
        const v = latLngToVector3(lat, lng, GLOBE_RADIUS);
        positions[i * 3] = v.x;
        positions[i * 3 + 1] = v.y;
        positions[i * 3 + 2] = v.z;
      }

      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      globalPointsGeoRef.current = pGeo;

      // Apply initial vertex colors based on active country & current theme
      applyDotColors(pGeo, dots, selectedDest.id, isDark);

      const globalPointsMesh = new THREE.Points(pGeo, globalPointsMat);
      globalDotsGroup.add(globalPointsMesh);
    };

    if (landDotsData.length > 0) {
      buildGlobalPoints(landDotsData);
    }

    // 5. Elevated Country Highlight Group
    const highlightGroup = new THREE.Group();
    countryHighlightGroupRef.current = highlightGroup;
    spinGroup.add(highlightGroup);

    // If highlight geometries and country dots are already loaded, build immediately on first paint!
    if (Object.keys(focusGeometriesRef.current).length > 0) {
      if (!dotTextureRef.current) dotTextureRef.current = createCircularDotTexture();
      countryHighlightsMapRef.current = buildHighlights(
        highlightGroup,
        focusGeometriesRef.current,
        focusCountryDotsRef.current,
        dotTextureRef.current,
        selectedDest.id,
        isDark,
      );
    }

    // 6. Atmospheric Luminous Halo around Sphere Horizon (Active only in dark mode)
    const atmosphereGeo = new THREE.SphereGeometry(GLOBE_RADIUS + 0.16, 96, 96);
    const atmosphereMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDir = normalize(vViewPosition);

          float rim = pow(1.0 - abs(dot(normal, viewDir)), 4.2);
          vec3 glowColor = vec3(0.08, 0.35, 0.85) * rim * 1.2;

          gl_FragColor = vec4(glowColor, rim * 0.8);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      visible: isDark,
    });
    atmosphereMatRef.current = atmosphereMat;
    const atmosphereMesh = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    worldPivot.add(atmosphereMesh);

    // 7. STRICT ROTATION CONTROL: ONLY HORIZONTAL ROTATION ALLOWED MANUALLY!
    // Now with drag inertia + idle auto-rotation
    let prevPointerX = 0;
    let lastDragDeltaX = 0;

    const AUTO_ROTATION_SPEED = 0.0012; // ~one revolution per 85 seconds
    const IDLE_RESUME_DELAY = 3000; // 3 seconds after last interaction

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDraggingRef.current = true;
      dragVelocityRef.current = 0;
      lastDragDeltaX = 0;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      prevPointerX = clientX;
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDraggingRef.current) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const deltaX = clientX - prevPointerX;

      // Strictly apply rotation only to azimuth (horizontal spin)
      targetAzimuthRef.current += deltaX * 0.005;
      lastDragDeltaX = deltaX;

      prevPointerX = clientX;
    };

    const onPointerUp = () => {
      isDraggingRef.current = false;
      lastInteractionTimeRef.current = performance.now();
      // Transfer last drag velocity for inertia
      dragVelocityRef.current = lastDragDeltaX * 0.005;
    };

    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    container.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // 8. Animation Loop
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const now = performance.now();

      // Apply drag inertia (exponential decay)
      if (!isDraggingRef.current && Math.abs(dragVelocityRef.current) > 0.00005) {
        targetAzimuthRef.current += dragVelocityRef.current;
        dragVelocityRef.current *= 0.94; // decay factor
      } else if (!isDraggingRef.current) {
        dragVelocityRef.current = 0;
      }

      // Idle auto-rotation: gentle continuous spin when user isn't interacting
      const idleElapsed = now - lastInteractionTimeRef.current;
      if (!isDraggingRef.current && Math.abs(dragVelocityRef.current) < 0.0001 && idleElapsed > IDLE_RESUME_DELAY) {
        targetAzimuthRef.current += AUTO_ROTATION_SPEED;
      }

      // Smooth Azimuth & Pitch Interpolation
      currentAzimuthRef.current += (targetAzimuthRef.current - currentAzimuthRef.current) * 0.07;
      currentPitchRef.current += (targetPitchRef.current - currentPitchRef.current) * 0.07;

      spinGroup.rotation.y = currentAzimuthRef.current;
      pitchGroup.rotation.x = currentPitchRef.current;

      // Smooth Scroll Horizon Elevation (Top Dome -> Full Earth)
      if (globePivotRef.current) {
        globePivotRef.current.position.y += (targetGlobeYRef.current - globePivotRef.current.position.y) * 0.08;
      }
      if (cameraRef.current) {
        cameraRef.current.position.z += (targetCameraZRef.current - cameraRef.current.position.z) * 0.08;
      }

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      if (!container || !cameraRef.current) return;
      const nw = container.clientWidth;
      const nh = container.clientHeight || 750;
      cameraRef.current.aspect = nw / nh;
      cameraRef.current.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
    };

    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      container.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);

      renderer.dispose();
      baseCoreGeo.dispose();
      baseCoreMat.dispose();
      atmosphereGeo.dispose();
      atmosphereMat.dispose();
      if (globalPointsGeoRef.current) {
        globalPointsGeoRef.current.dispose();
      }
      if (countryHighlightGroupRef.current) {
        while (countryHighlightGroupRef.current.children.length > 0) {
          const child = countryHighlightGroupRef.current.children[0] as any;
          if (child.geometry) child.geometry.dispose();
          if (child.material) {
            if (Array.isArray(child.material)) child.material.forEach((m: any) => m.dispose());
            else child.material.dispose();
          }
          countryHighlightGroupRef.current.remove(child);
        }
      }
      countryHighlightsMapRef.current = {};
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [landDotsData, bordersData]);

  const handleSelectDest = (dest: FocusDestination) => {
    setSelectedDest(dest);
    lastInteractionTimeRef.current = performance.now();
    dragVelocityRef.current = 0;
    if (onDestinationChange) onDestinationChange(dest);
  };

  return (
    <div className="relative w-full h-[620px] sm:h-[680px] lg:h-[720px] overflow-hidden flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(38,63,150,0.10)_0%,transparent_60%)] dark:bg-[radial-gradient(circle_at_center,rgba(22,166,178,0.14)_0%,rgba(38,63,150,0.08)_32%,transparent_68%)]">
      {/* Three.js 3D Earth Canvas */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full cursor-ew-resize z-0" />

      {/* Floating HUD: Matching Reference Specimen */}
      <div className="relative z-10 w-full container mx-auto px-4 sm:px-6 pointer-events-none flex flex-col justify-between h-full pt-4 pb-8">
        {/* Top-Left Options Tag */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/95 dark:bg-[#070e22]/90 border border-hairline dark:border-blue-500/20 px-3.5 py-1.5 backdrop-blur-md shadow-soft-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-navy dark:text-blue-100">
              Explore Your Options
            </span>
          </div>
        </div>

        {/* Bottom HUD: Destination in Focus Card & Country Selector Pills */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pointer-events-auto">
          {/* Destination in Focus Card */}
          <div className="lg:col-span-5 rounded-3xl bg-white/95 dark:bg-[#070e22]/95 border border-hairline dark:border-blue-500/25 p-6 backdrop-blur-xl shadow-soft-xl text-navy dark:text-white space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-widest uppercase text-primary dark:text-blue-400 block">
                  Destination in Focus
                </span>
                <div className="flex items-baseline gap-3 mt-0.5">
                  <h3 className="serif-display text-section-title font-normal text-navy dark:text-white">
                    {selectedDest.name}
                  </h3>
                  <span className="font-sans text-xs text-primary dark:text-blue-400 font-semibold tracking-wider">
                    {selectedDest.coordinates}
                  </span>
                </div>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary/10 dark:bg-primary/20 text-primary dark:text-blue-400 border border-primary/20 dark:border-blue-500/30">
                <MapPin className="h-5 w-5" />
              </div>
            </div>

            <p className="text-xs text-navy-muted dark:text-slate-300 leading-relaxed font-normal">
              {selectedDest.description}
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-hairline dark:border-blue-900/40 text-xs">
              <div>
                <span className="text-[10px] text-navy-muted/70 dark:text-slate-400 uppercase block font-semibold">Audited Tuition</span>
                <span className="font-semibold text-navy dark:text-white block mt-0.5">{selectedDest.annualFee}</span>
                <span className="text-[10px] text-navy-muted/60 dark:text-slate-400 block">{selectedDest.totalEstimatedFee}</span>
              </div>
              <div>
                <span className="text-[10px] text-navy-muted/70 dark:text-slate-400 uppercase block font-semibold">Clinical Exposure</span>
                <span className="font-semibold text-navy dark:text-white block mt-0.5 leading-tight">{selectedDest.hospitalBeds}</span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium block">✓ Attached teaching beds</span>
              </div>
            </div>

            <div className="pt-2 border-t border-hairline dark:border-blue-900/40 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-1.5 text-navy dark:text-slate-200">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{selectedDest.regulatoryStandard}</span>
              </div>
              <Link
                href={selectedDest.linkUrl}
                className="inline-flex items-center gap-1 font-bold text-primary dark:text-blue-400 hover:underline"
              >
                <span>View Colleges</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Destination Selector Pills (Clicking automatically rotates the Earth to that nation) */}
          <div className="lg:col-span-7 flex flex-col items-start lg:items-end space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-navy dark:text-blue-200 bg-white/90 dark:bg-[#070e22]/90 px-3.5 py-1.5 rounded-full backdrop-blur-sm border border-hairline dark:border-blue-900/40 shadow-soft-sm">
              All Focus Destinations Highlighted on Globe • Click to Auto-Rotate
            </span>
            <div className="flex flex-wrap gap-2">
              {DESTINATIONS.map((dest) => {
                const isActive = selectedDest.id === dest.id;
                return (
                  <button
                    key={dest.id}
                    onClick={() => handleSelectDest(dest)}
                    className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all backdrop-blur-md active:scale-95 ${
                      isActive
                        ? 'btn-signal shadow-signal-glow scale-105 font-bold'
                        : 'bg-white/95 text-navy hover:bg-tint-subtle border border-hairline shadow-soft-sm dark:bg-[#070e22]/90 dark:text-slate-200 dark:hover:bg-[#0f1d45] dark:border-blue-900/50'
                    }`}
                  >
                    {dest.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
