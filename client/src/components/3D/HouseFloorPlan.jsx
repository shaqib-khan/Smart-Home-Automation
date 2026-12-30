import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Box, Lightbulb, Tv, Wind, Fan, DoorClosed, Sparkles, 
  Eye, EyeOff, Zap, Droplets, Car, Home, Layers, RefreshCw, CheckCircle2, AlertCircle
} from 'lucide-react';
import * as THREE from 'three';
import { P, panel, subPanel, headerStyle, mutedStyle, accentStyle } from '../../utils/palette';

// Room Camera Target Configurations for Smooth Room Navigation
const ROOM_CAMERA_POSITIONS = {
  Overview: { pos: [22, 24, 28], target: [0, 0, 0] },
  'Living Room': { pos: [-8, 12, 6], target: [-8, 1, -5] },
  Bedroom: { pos: [7, 12, 6], target: [7, 1, -5] },
  Kitchen: { pos: [-8, 12, 16], target: [-8, 1, 6] },
  Bathroom: { pos: [7, 10, 11], target: [7, 1, 2] },
  Garage: { pos: [7, 12, 18], target: [7, 1, 8.5] }
};

export const HouseFloorPlan = () => {
  const mountRef = useRef(null);
  const { devices, rooms, toggleDevice, theme } = useApp();
  const isLight = theme === 'light';
  const [selectedRoom, setSelectedRoom] = useState('Overview');
  const [showOverlayCard, setShowOverlayCard] = useState(true);
  const [hoveredDevice, setHoveredDevice] = useState(null);
  const [deviceScreenPositions, setDeviceScreenPositions] = useState({});

  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const targetCamPosRef = useRef(new THREE.Vector3(22, 24, 28));
  const targetCamLookRef = useRef(new THREE.Vector3(0, 0, 0));
  const currentCamLookRef = useRef(new THREE.Vector3(0, 0, 0));

  // Dynamic 3D Object References
  const roomLightsRef = useRef({});
  const tvScreenMatRef = useRef(null);
  const fanBladesRef = useRef(null);
  const fanSpeedRef = useRef(0);
  const acGlowRef = useRef(null);
  const acAirflowGroupRef = useRef(null);
  const garageDoorRef = useRef(null);
  const waterPumpStreamRef = useRef(null);
  const smartPlugLedRef = useRef(null);
  const device3DPositionsRef = useRef({});

  // 1. Initialize Three.js Scene, Camera, Lighting & 3D Villa Geometry
  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const width = currentMount.clientWidth;
    const height = currentMount.clientHeight || 560;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    const initialBgColor = isLight ? 0xFEFAF3 : 0x17231D;
    scene.background = new THREE.Color(initialBgColor);
    scene.fog = new THREE.FogExp2(initialBgColor, 0.012);

    // --- Camera Setup ---
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(22, 24, 28);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // --- Renderer Setup ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    rendererRef.current = renderer;

    currentMount.appendChild(renderer.domElement);

    // --- Lighting System ---
    const ambientLight = new THREE.AmbientLight(isLight ? 0xE8F0E6 : 0x1E3026, 1.8);
    scene.add(ambientLight);

    const mainDirectionalLight = new THREE.DirectionalLight(isLight ? 0x84A282 : 0xB8CFB3, 2.0);
    mainDirectionalLight.position.set(25, 35, 20);
    mainDirectionalLight.castShadow = true;
    mainDirectionalLight.shadow.mapSize.width = 2048;
    mainDirectionalLight.shadow.mapSize.height = 2048;
    mainDirectionalLight.shadow.camera.near = 0.5;
    mainDirectionalLight.shadow.camera.far = 100;
    mainDirectionalLight.shadow.camera.left = -20;
    mainDirectionalLight.shadow.camera.right = 20;
    mainDirectionalLight.shadow.camera.top = 20;
    mainDirectionalLight.shadow.camera.bottom = -20;
    mainDirectionalLight.shadow.bias = -0.0005;
    scene.add(mainDirectionalLight);

    const fillLight = new THREE.DirectionalLight(0xF6E2E9, 0.8);
    fillLight.position.set(-20, 20, -15);
    scene.add(fillLight);

    // --- Grid & Ground Slab ---
    const gridHelper = new THREE.GridHelper(40, 40, 0x84A282, isLight ? 0xD8E8D5 : 0x263A2E);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // Villa Foundation Base Slab
    const foundationGeo = new THREE.BoxGeometry(32, 0.4, 26);
    const foundationMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0xF0ECE2 : 0x1E3026,
      roughness: 0.4,
      metalness: 0.5
    });
    const foundationMesh = new THREE.Mesh(foundationGeo, foundationMat);
    foundationMesh.position.set(0, -0.2, 1.5);
    foundationMesh.receiveShadow = true;
    scene.add(foundationMesh);

    // Baseboard Glow Border
    const foundationBorderGeo = new THREE.BoxGeometry(32.4, 0.1, 26.4);
    const foundationBorderMat = new THREE.MeshBasicMaterial({ color: 0x84A282, transparent: true, opacity: 0.35 });
    const foundationBorderMesh = new THREE.Mesh(foundationBorderGeo, foundationBorderMat);
    foundationBorderMesh.position.set(0, -0.42, 1.5);
    scene.add(foundationBorderMesh);

    // --- Materials Palette ---
    const wallMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0x8FA68B : 0x263A2E,
      roughness: 0.3,
      metalness: 0.2,
      transparent: true,
      opacity: 0.75
    });

    const wallTrimMat = new THREE.MeshStandardMaterial({ color: 0x84A282, roughness: 0.2, metalness: 0.7 });
    const woodMat = new THREE.MeshStandardMaterial({ color: isLight ? 0x6E5A44 : 0x3D4A3C, roughness: 0.6 });
    const metalMat = new THREE.MeshStandardMaterial({ color: isLight ? 0x8FA68B : 0x4D6352, metalness: 0.8, roughness: 0.2 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xB8CFB3, transparent: true, opacity: 0.35, roughness: 0.1 });

    const clickableMeshes = [];

    // --- Wall Builder Helper ---
    const createWall = (x, z, w, d, h = 2.4) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geo, wallMat);
      mesh.position.set(x, h / 2, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
    };

    // --- Outer Walls & Internal Partitions ---
    // Outer Bounds
    createWall(0, -10.5, 30.5, 0.3);  // Back Wall
    createWall(-15.2, 1.5, 0.3, 24.2); // Far Left Wall
    createWall(15.2, 1.5, 0.3, 24.2);  // Far Right Wall
    createWall(-8, 13.5, 14.8, 0.3);   // Front Left Wall (Kitchen)
    createWall(7, 13.5, 16.8, 0.3);    // Front Right Wall (Garage)

    // Internal Dividers
    createWall(-0.5, 1.5, 0.3, 24.2);  // Center Dividing Wall (Living/Kitchen vs Bed/Bath/Garage)
    createWall(-8, 1, 14.8, 0.3);      // Living Room / Kitchen Divide
    createWall(7, -0.5, 16.8, 0.3);    // Bedroom / Bathroom Divide
    createWall(7, 4.8, 16.8, 0.3);     // Bathroom / Garage Divide

    // --- Room Floor Tiles & Ceiling PointLights ---
    const roomConfigs = [
      { name: 'Living Room', x: -8, z: -5, w: 14, d: 10, color: 0x84A282, lightColor: 0xFEFAF3 },
      { name: 'Bedroom', x: 7, z: -5, w: 16, d: 10, color: 0xF6E2E9, lightColor: 0xFEFAF3 },
      { name: 'Kitchen', x: -8, z: 7.2, w: 14, d: 12, color: 0x6A8A68, lightColor: 0xFEFAF3 },
      { name: 'Bathroom', x: 7, z: 2.1, w: 16, d: 5, color: 0xB8CFB3, lightColor: 0xFEFAF3 },
      { name: 'Garage', x: 7, z: 9.1, w: 16, d: 8.5, color: 0x263A2E, lightColor: 0xFDF8F5 }
    ];

    roomConfigs.forEach(rc => {
      // Room Floor Tile
      const tileGeo = new THREE.BoxGeometry(rc.w - 0.3, 0.08, rc.d - 0.3);
      const tileMat = new THREE.MeshStandardMaterial({ color: rc.color, roughness: 0.3, opacity: 0.35, transparent: true });
      const tileMesh = new THREE.Mesh(tileGeo, tileMat);
      tileMesh.position.set(rc.x, 0.04, rc.z);
      tileMesh.receiveShadow = true;
      scene.add(tileMesh);

      // Ceiling PointLight for spatial room illumination
      const pLight = new THREE.PointLight(rc.lightColor, 0, 16);
      pLight.position.set(rc.x, 3.6, rc.z);
      pLight.castShadow = true;
      scene.add(pLight);
      roomLightsRef.current[rc.name] = pLight;

      // 3D Ceiling Light Fixture Bulb Marker
      const fixtureGroup = new THREE.Group();
      fixtureGroup.position.set(rc.x, 3.8, rc.z);

      const mountBaseGeo = new THREE.CylinderGeometry(0.3, 0.4, 0.15, 16);
      const mountBaseMesh = new THREE.Mesh(mountBaseGeo, metalMat);
      fixtureGroup.add(mountBaseMesh);

      const bulbGeo = new THREE.SphereGeometry(0.32, 16, 16);
      const bulbMat = new THREE.MeshBasicMaterial({ color: rc.lightColor });
      const bulbMesh = new THREE.Mesh(bulbGeo, bulbMat);
      bulbMesh.position.y = -0.15;
      bulbMesh.userData = { deviceName: `${rc.name} Light` };
      fixtureGroup.add(bulbMesh);

      scene.add(fixtureGroup);
      clickableMeshes.push(bulbMesh);

      // Register device 3D world position for HUD badge mapping
      device3DPositionsRef.current[`${rc.name} Light`] = new THREE.Vector3(rc.x, 3.8, rc.z);
    });

    // =========================================================================
    // 2. DETAILED ROOM FURNITURE & SMART APPLIANCES
    // =========================================================================

    // -------------------------------------------------------------------------
    // ROOM 1: LIVING ROOM (Sofa, Coffee Table, TV Console, Smart TV, Ceiling Fan, Smart Plug)
    // -------------------------------------------------------------------------
    const lrX = -8;
    const lrZ = -5;

    // Curved Modern Sofa
    const sofaGroup = new THREE.Group();
    sofaGroup.position.set(lrX, 0.1, lrZ + 2);

    const sofaBaseGeo = new THREE.BoxGeometry(5.2, 0.4, 2.2);
    const sofaMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
    const sofaBase = new THREE.Mesh(sofaBaseGeo, sofaMat);
    sofaBase.position.y = 0.2;
    sofaBase.castShadow = true;
    sofaGroup.add(sofaBase);

    // Cushion Top
    const cushionGeo = new THREE.BoxGeometry(5.0, 0.35, 2.0);
    const cushionMat = new THREE.MeshStandardMaterial({ color: 0xF6E2E9, roughness: 0.7 });
    const cushionMesh = new THREE.Mesh(cushionGeo, cushionMat);
    cushionMesh.position.y = 0.55;
    sofaGroup.add(cushionMesh);

    // Backrest
    const backrestGeo = new THREE.BoxGeometry(5.2, 1.1, 0.4);
    const backrestMesh = new THREE.Mesh(backrestGeo, sofaMat);
    backrestMesh.position.set(0, 0.95, -0.9);
    backrestMesh.castShadow = true;
    sofaGroup.add(backrestMesh);

    // Armrests
    const armGeo = new THREE.BoxGeometry(0.4, 0.8, 2.2);
    const leftArm = new THREE.Mesh(armGeo, sofaMat);
    leftArm.position.set(-2.4, 0.6, 0);
    const rightArm = new THREE.Mesh(armGeo, sofaMat);
    rightArm.position.set(2.4, 0.6, 0);
    sofaGroup.add(leftArm);
    sofaGroup.add(rightArm);

    scene.add(sofaGroup);

    // Coffee Table
    const coffeeTableGroup = new THREE.Group();
    coffeeTableGroup.position.set(lrX, 0.1, lrZ - 0.8);

    const tableTopGeo = new THREE.BoxGeometry(3.0, 0.1, 1.5);
    const tableTopMesh = new THREE.Mesh(tableTopGeo, glassMat);
    tableTopMesh.position.y = 0.6;
    coffeeTableGroup.add(tableTopMesh);

    const legGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.6, 12);
    [[-1.3, -0.6], [1.3, -0.6], [-1.3, 0.6], [1.3, 0.6]].map(([lx, lz], i) => {
      const leg = new THREE.Mesh(legGeo, metalMat);
      leg.position.set(lx, 0.3, lz);
      coffeeTableGroup.add(leg);
    });

    scene.add(coffeeTableGroup);

    // TV Cabinet / Console Unit
    const tvConsoleGeo = new THREE.BoxGeometry(5.5, 0.7, 1.2);
    const tvConsoleMesh = new THREE.Mesh(tvConsoleGeo, woodMat);
    tvConsoleMesh.position.set(lrX, 0.35, lrZ - 4.2);
    tvConsoleMesh.castShadow = true;
    scene.add(tvConsoleMesh);

    // SMART TV (Interactive Device)
    const tvGroup = new THREE.Group();
    tvGroup.position.set(lrX, 2.4, lrZ - 4.6);

    const tvBezelGeo = new THREE.BoxGeometry(4.4, 2.5, 0.15);
    const tvBezelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.8 });
    const tvBezelMesh = new THREE.Mesh(tvBezelGeo, tvBezelMat);
    tvBezelMesh.castShadow = true;
    tvGroup.add(tvBezelMesh);

    // Screen
    const tvScreenGeo = new THREE.PlaneGeometry(4.2, 2.3);
    const tvScreenMat = new THREE.MeshBasicMaterial({ color: 0x090d16 });
    const tvScreenMesh = new THREE.Mesh(tvScreenGeo, tvScreenMat);
    tvScreenMesh.position.z = 0.08;
    tvScreenMesh.userData = { deviceName: 'Smart TV' };
    tvGroup.add(tvScreenMesh);
    scene.add(tvGroup);

    tvScreenMatRef.current = tvScreenMat;
    clickableMeshes.push(tvScreenMesh);
    device3DPositionsRef.current['Smart TV'] = new THREE.Vector3(lrX, 2.4, lrZ - 4.6);

    // CEILING FAN (Interactive Device)
    const fanAssemblyGroup = new THREE.Group();
    fanAssemblyGroup.position.set(lrX, 3.8, lrZ);

    const fanMountGeo = new THREE.CylinderGeometry(0.35, 0.45, 0.2, 24);
    const fanMountMesh = new THREE.Mesh(fanMountGeo, metalMat);
    fanMountMesh.position.y = -0.1;
    fanAssemblyGroup.add(fanMountMesh);

    const fanRodGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.6, 16);
    const fanRodMesh = new THREE.Mesh(fanRodGeo, metalMat);
    fanRodMesh.position.y = -0.4;
    fanAssemblyGroup.add(fanRodMesh);

    const fanMotorGeo = new THREE.CylinderGeometry(0.7, 0.65, 0.35, 32);
    const fanMotorMesh = new THREE.Mesh(fanMotorGeo, metalMat);
    fanMotorMesh.position.y = -0.75;
    fanAssemblyGroup.add(fanMotorMesh);

    // Rotating Blades Subgroup (5 Aerodynamic Blades)
    const fanBladesGroup = new THREE.Group();
    fanBladesGroup.position.y = -0.78;

    const bladeMat = new THREE.MeshStandardMaterial({ color: 0x1E3026, roughness: 0.4, metalness: 0.6 });
    const bladeAccentMat = new THREE.MeshBasicMaterial({ color: 0x84A282 });

    const bladeCount = 5;
    for (let i = 0; i < bladeCount; i++) {
      const angle = (i * Math.PI * 2) / bladeCount;
      const armGroup = new THREE.Group();
      armGroup.rotation.y = angle;

      const bracketGeo = new THREE.BoxGeometry(0.5, 0.04, 0.1);
      const bracketMesh = new THREE.Mesh(bracketGeo, bladeAccentMat);
      bracketMesh.position.x = 0.6;
      armGroup.add(bracketMesh);

      const bladeGeo = new THREE.BoxGeometry(1.8, 0.03, 0.34);
      const bladeMesh = new THREE.Mesh(bladeGeo, bladeMat);
      bladeMesh.position.x = 1.6;
      bladeMesh.rotation.z = 0.2; // 12-deg aerodynamic pitch angle
      armGroup.add(bladeMesh);

      fanBladesGroup.add(armGroup);
    }

    fanBladesGroup.userData = { deviceName: 'Ceiling Fan' };
    fanAssemblyGroup.add(fanBladesGroup);
    scene.add(fanAssemblyGroup);

    fanBladesRef.current = fanBladesGroup;
    clickableMeshes.push(fanBladesGroup);
    device3DPositionsRef.current['Ceiling Fan'] = new THREE.Vector3(lrX, 3.0, lrZ);

    // SMART PLUG (Interactive Device)
    const smartPlugGroup = new THREE.Group();
    smartPlugGroup.position.set(lrX + 6.6, 0.8, lrZ + 2);

    const plugPlateGeo = new THREE.BoxGeometry(0.1, 0.4, 0.4);
    const plugPlateMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 });
    const plugPlateMesh = new THREE.Mesh(plugPlateGeo, plugPlateMat);
    smartPlugGroup.add(plugPlateMesh);

    const plugBodyGeo = new THREE.BoxGeometry(0.25, 0.3, 0.3);
    const plugBodyMesh = new THREE.Mesh(plugBodyGeo, plugPlateMat);
    plugBodyMesh.position.x = -0.15;
    smartPlugGroup.add(plugBodyMesh);

    const plugLedGeo = new THREE.SphereGeometry(0.05, 12, 12);
    const plugLedMat = new THREE.MeshBasicMaterial({ color: 0x84A282 });
    const plugLedMesh = new THREE.Mesh(plugLedGeo, plugLedMat);
    plugLedMesh.position.set(-0.28, 0.08, 0.08);
    plugLedMesh.userData = { deviceName: 'Smart Plug' };
    smartPlugGroup.add(plugLedMesh);

    scene.add(smartPlugGroup);
    smartPlugLedRef.current = plugLedMat;
    clickableMeshes.push(plugLedMesh);
    device3DPositionsRef.current['Smart Plug'] = new THREE.Vector3(lrX + 6.6, 0.8, lrZ + 2);

    // -------------------------------------------------------------------------
    // ROOM 2: BEDROOM (Bed, Side Tables, Air Conditioner, Bedroom Light)
    // -------------------------------------------------------------------------
    const brX = 7;
    const brZ = -5;

    // Double Bed
    const bedGroup = new THREE.Group();
    bedGroup.position.set(brX, 0.1, brZ - 1);

    const bedFrameGeo = new THREE.BoxGeometry(4.2, 0.5, 4.6);
    const bedFrameMesh = new THREE.Mesh(bedFrameGeo, woodMat);
    bedFrameMesh.position.y = 0.25;
    bedFrameMesh.castShadow = true;
    bedGroup.add(bedFrameMesh);

    // Headboard
    const headboardGeo = new THREE.BoxGeometry(4.4, 2.0, 0.4);
    const headboardMesh = new THREE.Mesh(headboardGeo, woodMat);
    headboardMesh.position.set(0, 1.0, -2.2);
    headboardMesh.castShadow = true;
    bedGroup.add(headboardMesh);

    // Mattress & Duvet
    const mattressGeo = new THREE.BoxGeometry(4.0, 0.45, 4.2);
    const mattressMat = new THREE.MeshStandardMaterial({ color: 0xB8CFB3, roughness: 0.6 });
    const mattressMesh = new THREE.Mesh(mattressGeo, mattressMat);
    mattressMesh.position.y = 0.65;
    bedGroup.add(mattressMesh);

    // Pillows
    const pillowGeo = new THREE.BoxGeometry(1.6, 0.2, 0.9);
    const pillowMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
    [-1.0, 1.0].map((px) => {
      const pillow = new THREE.Mesh(pillowGeo, pillowMat);
      pillow.position.set(px, 0.95, -1.6);
      bedGroup.add(pillow);
    });

    scene.add(bedGroup);

    // Side Tables
    [-2.8, 2.8].map((sideX) => {
      const sideTableGeo = new THREE.BoxGeometry(1.0, 0.9, 1.0);
      const sideTableMesh = new THREE.Mesh(sideTableGeo, woodMat);
      sideTableMesh.position.set(brX + sideX, 0.45, brZ - 3.1);
      sideTableMesh.castShadow = true;
      scene.add(sideTableMesh);
    });

    // AIR CONDITIONER (Interactive Device)
    const acGroup = new THREE.Group();
    acGroup.position.set(brX, 2.6, brZ - 4.6);

    const acBodyGeo = new THREE.BoxGeometry(3.0, 0.9, 0.65);
    const acBodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 });
    const acBodyMesh = new THREE.Mesh(acBodyGeo, acBodyMat);
    acBodyMesh.castShadow = true;
    acGroup.add(acBodyMesh);

    // Front Louver Slot & Display LED
    const acLouverGeo = new THREE.BoxGeometry(2.6, 0.1, 0.55);
    const acLouverMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.3 });
    const acLouverMesh = new THREE.Mesh(acLouverGeo, acLouverMat);
    acLouverMesh.position.set(0, -0.3, 0.05);
    acGroup.add(acLouverMesh);

    const acDisplayGeo = new THREE.PlaneGeometry(0.4, 0.2);
    const acDisplayMat = new THREE.MeshBasicMaterial({ color: 0x090d16 });
    const acDisplayMesh = new THREE.Mesh(acDisplayGeo, acDisplayMat);
    acDisplayMesh.position.set(1.0, 0.1, 0.34);
    acDisplayMesh.userData = { deviceName: 'Air Conditioner' };
    acGroup.add(acDisplayMesh);

    // Cool Airflow Translucent Particle/Stream Visualization
    const airflowGroup = new THREE.Group();
    airflowGroup.position.set(0, -0.6, 0.4);

    for (let k = 0; k < 6; k++) {
      const streamGeo = new THREE.ConeGeometry(0.12, 1.2, 12);
      const streamMat = new THREE.MeshBasicMaterial({ color: 0xB8CFB3, transparent: true, opacity: 0.35 });
      const streamMesh = new THREE.Mesh(streamGeo, streamMat);
      streamMesh.rotation.x = Math.PI / 1.3;
      streamMesh.position.set(-1.0 + k * 0.4, -0.4, 0.3);
      airflowGroup.add(streamMesh);
    }
    airflowGroup.visible = false;
    acGroup.add(airflowGroup);

    scene.add(acGroup);
    acGlowRef.current = acDisplayMat;
    acAirflowGroupRef.current = airflowGroup;
    clickableMeshes.push(acDisplayMesh);
    device3DPositionsRef.current['Air Conditioner'] = new THREE.Vector3(brX, 2.6, brZ - 4.6);

    // -------------------------------------------------------------------------
    // ROOM 3: KITCHEN (Counters, Cabinets, Sink, Refrigerator, Stove, Kitchen Light)
    // -------------------------------------------------------------------------
    const kitchX = -8;
    const kitchZ = 7.2;

    // L-Shaped Kitchen Countertop
    const counterGroup = new THREE.Group();
    counterGroup.position.set(kitchX - 3.5, 0.1, kitchZ);

    const counterBaseGeo = new THREE.BoxGeometry(1.6, 1.0, 8.0);
    const counterBaseMat = new THREE.MeshStandardMaterial({ color: 0x6A8A68, roughness: 0.4 });
    const counterBase = new THREE.Mesh(counterBaseGeo, counterBaseMat);
    counterBase.position.y = 0.5;
    counterBase.castShadow = true;
    counterGroup.add(counterBase);

    const marbleTopGeo = new THREE.BoxGeometry(1.8, 0.1, 8.2);
    const marbleTopMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.2 });
    const marbleTop = new THREE.Mesh(marbleTopGeo, marbleTopMat);
    marbleTop.position.y = 1.05;
    counterGroup.add(marbleTop);

    // Stainless Steel Sink & Faucet
    const sinkGeo = new THREE.BoxGeometry(1.0, 0.02, 1.5);
    const sinkMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.1 });
    const sinkMesh = new THREE.Mesh(sinkGeo, sinkMat);
    sinkMesh.position.set(0, 1.11, -1.5);
    counterGroup.add(sinkMesh);

    scene.add(counterGroup);

    // Refrigerator
    const fridgeGroup = new THREE.Group();
    fridgeGroup.position.set(kitchX + 4.5, 0.1, kitchZ - 3.5);

    const fridgeGeo = new THREE.BoxGeometry(2.0, 3.4, 1.8);
    const fridgeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8, roughness: 0.2 });
    const fridgeMesh = new THREE.Mesh(fridgeGeo, fridgeMat);
    fridgeMesh.position.y = 1.7;
    fridgeMesh.castShadow = true;
    fridgeGroup.add(fridgeMesh);

    scene.add(fridgeGroup);

    // -------------------------------------------------------------------------
    // ROOM 4: BATHROOM (Wash Basin, Mirror, Toilet, Shower, Water Pump)
    // -------------------------------------------------------------------------
    const bathX = 7;
    const bathZ = 2.1;

    // Wash Basin & Mirror
    const basinGroup = new THREE.Group();
    basinGroup.position.set(bathX - 5, 0.1, bathZ);

    const basinBaseGeo = new THREE.BoxGeometry(1.2, 1.0, 2.0);
    const basinMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
    const basinBase = new THREE.Mesh(basinBaseGeo, basinMat);
    basinBase.position.y = 0.5;
    basinGroup.add(basinBase);

    // Mirror
    const mirrorGeo = new THREE.BoxGeometry(0.1, 1.8, 1.6);
    const mirrorMat = new THREE.MeshStandardMaterial({ color: 0xB8CFB3, metalness: 0.95, roughness: 0.05 });
    const mirrorMesh = new THREE.Mesh(mirrorGeo, mirrorMat);
    mirrorMesh.position.set(-0.55, 2.0, 0);
    basinGroup.add(mirrorMesh);

    scene.add(basinGroup);

    // Toilet
    const toiletGeo = new THREE.BoxGeometry(1.0, 1.1, 1.4);
    const toiletMesh = new THREE.Mesh(toiletGeo, basinMat);
    toiletMesh.position.set(bathX, 0.55, bathZ - 1.5);
    scene.add(toiletMesh);

    // WATER PUMP (Interactive Device in Bathroom Utility Corner)
    const pumpGroup = new THREE.Group();
    pumpGroup.position.set(bathX + 5.5, 0.1, bathZ);

    const pumpBaseGeo = new THREE.BoxGeometry(1.4, 1.0, 1.2);
    const pumpBaseMat = new THREE.MeshStandardMaterial({ color: 0x6A8A68, roughness: 0.4, metalness: 0.6 });
    const pumpBaseMesh = new THREE.Mesh(pumpBaseGeo, pumpBaseMat);
    pumpBaseMesh.position.y = 0.5;
    pumpBaseMesh.castShadow = true;
    pumpGroup.add(pumpBaseMesh);

    const pumpCylinderGeo = new THREE.CylinderGeometry(0.4, 0.4, 1.2, 20);
    const pumpCylinderMat = new THREE.MeshStandardMaterial({ color: 0x84A282, metalness: 0.8 });
    const pumpCylinderMesh = new THREE.Mesh(pumpCylinderGeo, pumpCylinderMat);
    pumpCylinderMesh.position.set(0, 1.2, 0);
    pumpGroup.add(pumpCylinderMesh);

    const pumpGaugeGeo = new THREE.SphereGeometry(0.18, 16, 16);
    const pumpGaugeMat = new THREE.MeshBasicMaterial({ color: 0x84A282 });
    const pumpGaugeMesh = new THREE.Mesh(pumpGaugeGeo, pumpGaugeMat);
    pumpGaugeMesh.position.set(0.6, 1.2, 0);
    pumpGaugeMesh.userData = { deviceName: 'Water Pump' };
    pumpGroup.add(pumpGaugeMesh);

    // Water Flow Stream Visualization
    const waterStreamGeo = new THREE.CylinderGeometry(0.08, 0.08, 1.8, 12);
    const waterStreamMat = new THREE.MeshBasicMaterial({ color: 0xB8CFB3, transparent: true, opacity: 0.0 });
    const waterStreamMesh = new THREE.Mesh(waterStreamGeo, waterStreamMat);
    waterStreamMesh.position.set(0, 2.1, 0);
    pumpGroup.add(waterStreamMesh);

    scene.add(pumpGroup);
    waterPumpStreamRef.current = waterStreamMat;
    clickableMeshes.push(pumpGaugeMesh);
    device3DPositionsRef.current['Water Pump'] = new THREE.Vector3(bathX + 5.5, 0.8, bathZ);

    // -------------------------------------------------------------------------
    // ROOM 5: GARAGE (Garage Door, Walls, Modern Sports Car)
    // -------------------------------------------------------------------------
    const garX = 7;
    const garZ = 9.1;

    // GARAGE DOOR (Interactive Segmented Panel Door)
    const garDoorGeo = new THREE.BoxGeometry(9.8, 2.6, 0.2);
    const garDoorMat = new THREE.MeshStandardMaterial({ color: 0x84A282, roughness: 0.3, metalness: 0.6, transparent: true, opacity: 0.9 });
    const garDoorMesh = new THREE.Mesh(garDoorGeo, garDoorMat);
    garDoorMesh.position.set(garX, 1.3, garZ + 4.1);
    garDoorMesh.castShadow = true;
    garDoorMesh.userData = { deviceName: 'Garage Door' };
    scene.add(garDoorMesh);

    garageDoorRef.current = garDoorMesh;
    clickableMeshes.push(garDoorMesh);
    device3DPositionsRef.current['Garage Door'] = new THREE.Vector3(garX, 1.3, garZ + 4.1);

    // Modern Sports Car inside Garage
    const carGroup = new THREE.Group();
    carGroup.position.set(garX, 0.1, garZ - 0.5);

    // Body Base Chassis
    const carBodyGeo = new THREE.BoxGeometry(3.6, 0.9, 6.8);
    const carBodyMat = new THREE.MeshStandardMaterial({ color: 0x6A8A68, roughness: 0.2, metalness: 0.8 });
    const carBodyMesh = new THREE.Mesh(carBodyGeo, carBodyMat);
    carBodyMesh.position.y = 0.65;
    carBodyMesh.castShadow = true;
    carGroup.add(carBodyMesh);

    // Cabin Glass Top
    const carCabinGeo = new THREE.BoxGeometry(3.0, 0.7, 3.4);
    const carCabinMat = new THREE.MeshPhysicalMaterial({ color: 0x090d16, roughness: 0.1, transparent: true, opacity: 0.85 });
    const carCabinMesh = new THREE.Mesh(carCabinGeo, carCabinMat);
    carCabinMesh.position.set(0, 1.35, -0.4);
    carGroup.add(carCabinMesh);

    // Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.35, 20);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });
    [
      [-1.9, 1.8], [1.9, 1.8], [-1.9, -1.8], [1.9, -1.8]
    ].forEach(([wx, wz]) => {
      const wheel = new THREE.Mesh(wheelGeo, wheelMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.45, wz);
      carGroup.add(wheel);
    });

    scene.add(carGroup);

    // =========================================================================
    // 3. RAYCASTING INTERACTION & MOUSE/TOUCH ORBIT CONTROLS
    // =========================================================================
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let isDragging = false;
    let mouseDownPos = { x: 0, y: 0 };
    let previousMousePos = { x: 0, y: 0 };
    let isOrbiting = false;

    const handleMouseDown = (e) => {
      isDragging = false;
      isOrbiting = true;
      mouseDownPos = { x: e.clientX, y: e.clientY };
      previousMousePos = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
      if (Math.abs(e.clientX - mouseDownPos.x) > 5 || Math.abs(e.clientY - mouseDownPos.y) > 5) {
        isDragging = true;
      }

      // Hover Raycasting for Device Tooltip & Pointer Cursor
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(clickableMeshes, true);

      if (intersects.length > 0) {
        let obj = intersects[0].object;
        while (obj && !obj.userData?.deviceName && obj.parent) {
          obj = obj.parent;
        }
        if (obj && obj.userData?.deviceName) {
          setHoveredDevice(obj.userData.deviceName);
          renderer.domElement.style.cursor = 'pointer';
        }
      } else {
        setHoveredDevice(null);
        renderer.domElement.style.cursor = isOrbiting ? 'grabbing' : 'grab';
      }

      // Orbit Rotation
      if (isOrbiting && isDragging) {
        const deltaX = e.clientX - previousMousePos.x;
        const deltaY = e.clientY - previousMousePos.y;

        const rotSpeed = 0.005;
        const camPos = camera.position;
        const radius = Math.sqrt(camPos.x * camPos.x + camPos.z * camPos.z);
        let theta = Math.atan2(camPos.x, camPos.z);

        theta -= deltaX * rotSpeed;
        camPos.x = radius * Math.sin(theta);
        camPos.z = radius * Math.cos(theta);
        camPos.y = Math.max(5, Math.min(45, camPos.y + deltaY * 0.08));

        targetCamPosRef.current.copy(camPos);
        previousMousePos = { x: e.clientX, y: e.clientY };
      }
    };

    const handleMouseUp = (e) => {
      isOrbiting = false;
      renderer.domElement.style.cursor = 'grab';
      if (isDragging) return;

      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(clickableMeshes, true);

      if (intersects.length > 0) {
        let obj = intersects[0].object;
        while (obj && !obj.userData?.deviceName && obj.parent) {
          obj = obj.parent;
        }

        if (obj && obj.userData?.deviceName) {
          const targetDevName = obj.userData.deviceName;
          const dev = devices.find(d => d.name.toLowerCase().includes(targetDevName.toLowerCase()));
          if (dev) {
            toggleDevice(dev._id);
          }
        }
      }
    };

    // Wheel Zoom Control
    const handleWheel = (e) => {
      e.preventDefault();
      const zoomFactor = e.deltaY > 0 ? 1.08 : 0.92;
      targetCamPosRef.current.multiplyScalar(zoomFactor);
      targetCamPosRef.current.y = Math.max(5, Math.min(50, targetCamPosRef.current.y));
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('mousedown', handleMouseDown);
    domEl.addEventListener('mousemove', handleMouseMove);
    domEl.addEventListener('mouseup', handleMouseUp);
    domEl.addEventListener('wheel', handleWheel, { passive: false });

    // =========================================================================
    // 4. ANIMATION FRAME LOOP
    // =========================================================================
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth Camera Lerp Interpolation
      camera.position.lerp(targetCamPosRef.current, 0.08);
      currentCamLookRef.current.lerp(targetCamLookRef.current, 0.08);
      camera.lookAt(currentCamLookRef.current);

      // Smooth Ceiling Fan Rotation Animation
      const fanDev = devices.find(d => d.name.includes('Fan'));
      if (fanBladesRef.current) {
        if (fanDev && fanDev.state) {
          fanSpeedRef.current = Math.min(fanSpeedRef.current + 0.008, 0.18);
        } else {
          fanSpeedRef.current = Math.max(fanSpeedRef.current - 0.004, 0);
        }
        if (fanSpeedRef.current > 0) {
          fanBladesRef.current.rotation.y += fanSpeedRef.current;
        }
      }

      // Update 2D Screen Coordinates for Floating HUD Device Badges
      const screenPosMap = {};
      Object.entries(device3DPositionsRef.current).forEach(([devName, pos3D]) => {
        const projPos = pos3D.clone().project(camera);
        const x = ((projPos.x + 1) * width) / 2;
        const y = ((-projPos.y + 1) * height) / 2;
        screenPosMap[devName] = { x, y, visible: projPos.z < 1 };
      });
      setDeviceScreenPositions(screenPosMap);

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!currentMount) return;
      const w = currentMount.clientWidth;
      const h = currentMount.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domEl.removeEventListener('mousedown', handleMouseDown);
      domEl.removeEventListener('mousemove', handleMouseMove);
      domEl.removeEventListener('mouseup', handleMouseUp);
      domEl.removeEventListener('wheel', handleWheel);
      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Smooth Room Camera Transitions
  useEffect(() => {
    const config = ROOM_CAMERA_POSITIONS[selectedRoom] || ROOM_CAMERA_POSITIONS.Overview;
    targetCamPosRef.current.set(...config.pos);
    targetCamLookRef.current.set(...config.target);
  }, [selectedRoom]);

  // Synchronize Three.js Scene Background on Theme Switch
  useEffect(() => {
    if (sceneRef.current) {
      const bgColor = theme === 'light' ? 0xFEFAF3 : 0x17231D;
      sceneRef.current.background = new THREE.Color(bgColor);
      sceneRef.current.fog = new THREE.FogExp2(bgColor, 0.012);
    }
  }, [theme]);

  // Synchronize 3D Object Materials & States with App Context Device Array
  useEffect(() => {
    if (!roomLightsRef.current) return;

    // A. Room Lights (Living Room, Bedroom, Kitchen)
    const roomLightsMap = [
      { room: 'Living Room', deviceName: 'Living Room Light' },
      { room: 'Bedroom', deviceName: 'Bedroom Light' },
      { room: 'Kitchen', deviceName: 'Kitchen Light' }
    ];

    roomLightsMap.forEach(rl => {
      const dev = devices.find(d => d.name === rl.deviceName);
      if (roomLightsRef.current[rl.room]) {
        roomLightsRef.current[rl.room].intensity = (dev && dev.state) ? 3.2 : 0.15;
      }
    });

    // B. Smart TV Screen Glow
    const tvDev = devices.find(d => d.name.includes('Smart TV'));
    if (tvScreenMatRef.current) {
      tvScreenMatRef.current.color.setHex((tvDev && tvDev.state) ? 0xFEFAF3 : 0x17231D);
    }

    // C. Air Conditioner LED Display & Airflow Stream
    const acDev = devices.find(d => d.name.includes('Air Conditioner'));
    if (acGlowRef.current) {
      acGlowRef.current.color.setHex((acDev && acDev.state) ? 0x84A282 : 0x17231D);
    }
    if (acAirflowGroupRef.current) {
      acAirflowGroupRef.current.visible = !!(acDev && acDev.state);
    }

    // D. Smart Plug Active LED
    const plugDev = devices.find(d => d.name.includes('Smart Plug'));
    if (smartPlugLedRef.current) {
      smartPlugLedRef.current.color.setHex((plugDev && plugDev.state) ? 0x84A282 : 0x304638);
    }

    // E. Water Pump Stream
    const pumpDev = devices.find(d => d.name.includes('Water Pump'));
    if (waterPumpStreamRef.current) {
      waterPumpStreamRef.current.opacity = (pumpDev && pumpDev.state) ? 0.75 : 0.0;
    }

    // F. Garage Door Open/Closed Smooth Positioning
    const gDoorDev = devices.find(d => d.name.includes('Garage Door'));
    if (garageDoorRef.current && gDoorDev) {
      garageDoorRef.current.position.y = gDoorDev.state ? 3.6 : 1.3;
    }
  }, [devices]);

  const activeRoomData = rooms.find(r => r.name === selectedRoom) || { temperature: 24, humidity: 48, status: 'Optimal' };
  const roomDevices = devices.filter(d => selectedRoom === 'Overview' || d.room === selectedRoom);

  return (
    <div className="space-y-6">
      {/* Header HUD */}
      <div className="p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4 transition-colors" style={panel(isLight)}>
        <div>
          <h2 className="hud-title text-lg sm:text-xl font-extrabold flex items-center gap-2.5 sm:gap-3" style={{ color: isLight ? P.oliveDark : P.sage }}>
            <Box className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: isLight ? P.oliveDark : P.sage }} />
            3D Interactive Villa Digital Twin
          </h2>
          <p className="text-xs mt-1 font-medium" style={mutedStyle(isLight)}>
            Complete 5-room villa floor plan. Click any 3D appliance or use the UI controls to command your home in real time!
          </p>
        </div>

        {/* Room Navigation Tabs */}
        <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl max-w-full overflow-x-auto whitespace-nowrap" style={{
          background: isLight ? 'rgba(0, 0, 0, 0.20)' : P.darkElevated,
          border: isLight ? '1px solid rgba(0, 113, 227, 0.35)' : `1px solid ${P.darkBorder}`,
        }}>
          {['Overview', 'Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Garage'].map(rm => (
            <button
              key={rm}
              onClick={() => setSelectedRoom(rm)}
              className="px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all flex-shrink-0"
              style={selectedRoom === rm ? {
                background: P.olive,
                color: '#FFFFFF',
                boxShadow: '0 4px 12px rgba(0, 113, 227, 0.35)',
                transform: 'scale(1.04)',
              } : {
                color: isLight ? P.textSecondary : P.darkTextSecondary,
                background: 'transparent',
              }}
            >
              {rm}
            </button>
          ))}
        </div>
      </div>

      {/* 3D WebGL Canvas Viewport */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl min-h-[460px] sm:min-h-[540px] transition-colors" style={{
        background: isLight ? '#FFFFFF' : '#000000',
        border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
      }}>
        <div ref={mountRef} className="w-full h-[460px] sm:h-[540px] lg:h-[600px] cursor-grab active:cursor-grabbing" />

        {/* Live Telemetry Info Badge (Top Left) */}
        <div className="absolute top-4 left-4 p-3.5 rounded-2xl text-xs space-y-1.5 shadow-2xl pointer-events-none z-10 transition-colors" style={{
          background: isLight ? 'rgba(255, 255, 255, 0.95)' : 'rgba(30, 48, 38, 0.92)',
          border: isLight ? '1px solid rgba(0, 113, 227, 0.40)' : `1px solid ${P.darkBorder}`,
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        }}>
          <div className="text-[10px] uppercase font-black hud-title flex items-center gap-1.5" style={{ color: isLight ? P.oliveDark : P.sage }}>
            <Sparkles className="w-3.5 h-3.5" style={{ color: isLight ? P.oliveDark : P.sage }} /> WebGL 3D Villa Spatial Mesh
          </div>
          <div className="flex items-center gap-2 font-bold text-[11px]" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
            <span className="w-2.5 h-2.5 rounded-full animate-ping flex-shrink-0" style={{ background: P.olive }}></span>
            <span>Click 3D Objects / Drag & Scroll to Rotate & Zoom</span>
          </div>
        </div>

        {/* Hover Tooltip Overlay */}
        {hoveredDevice && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-black shadow-2xl backdrop-blur-md animate-in fade-in z-20 pointer-events-none" style={{
            background: P.olive,
            color: '#FFFFFF',
            border: '1px solid rgba(255, 255, 255, 0.40)',
            boxShadow: '0 4px 16px rgba(0, 113, 227, 0.40)',
          }}>
            {hoveredDevice} • Click to toggle
          </div>
        )}

        {/* Floating 3D Device Status Badges Overlay */}
        {Object.entries(deviceScreenPositions).map(([devName, pos]) => {
          const dev = devices.find(d => d.name === devName);
          if (!dev || !pos.visible || pos.x < 30 || pos.x > 800 || pos.y < 30 || pos.y > 550) return null;

          return (
            <div
              key={devName}
              style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto z-10"
            >
              <button
                onClick={() => toggleDevice(dev._id)}
                className="px-2.5 py-1 rounded-full text-[10px] font-extrabold backdrop-blur-md border shadow-xl transition-all flex items-center gap-1.5 whitespace-nowrap"
                style={dev.state ? {
                  background: P.olive,
                  color: '#FFFFFF',
                  borderColor: 'rgba(255, 255, 255, 0.40)',
                  boxShadow: '0 4px 14px rgba(0, 113, 227, 0.35)',
                } : {
                  background: isLight ? 'rgba(255, 255, 255, 0.95)' : 'rgba(30, 48, 38, 0.92)',
                  color: isLight ? P.textSecondary : P.darkTextSecondary,
                  border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: dev.state ? '#FFFFFF' : (isLight ? '#86868B' : '#6E6E73') }}></span>
                <span>{dev.name} — {dev.name.includes('Door') ? (dev.state ? 'OPEN' : 'CLOSED') : (dev.state ? 'ON' : 'OFF')}</span>
              </button>
            </div>
          );
        })}

        {/* Toggle Panel Button (Top Right) */}
        <button
          onClick={() => setShowOverlayCard(!showOverlayCard)}
          className="absolute top-4 right-4 backdrop-blur-md px-3.5 py-2 rounded-xl text-xs font-black shadow-2xl transition-all flex items-center gap-1.5 z-20"
          style={{
            background: isLight ? 'rgba(255, 255, 255, 0.95)' : 'rgba(30, 48, 38, 0.92)',
            border: isLight ? '1px solid rgba(0, 113, 227, 0.40)' : `1px solid ${P.darkBorder}`,
            color: isLight ? P.oliveDark : P.sage,
          }}
        >
          {showOverlayCard ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span className="hidden xs:inline">{showOverlayCard ? 'Hide Controls' : 'Show Controls'}</span>
        </button>

        {/* Floating Desktop Dashboard Control Panel */}
        {showOverlayCard && (
          <div className="hidden sm:block absolute bottom-5 right-5 w-80 p-5 shadow-2xl animate-in fade-in z-20 max-h-[460px] overflow-y-auto rounded-3xl" style={{
            background: isLight ? 'rgba(255, 255, 255, 0.98)' : 'rgba(30, 48, 38, 0.96)',
            border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
          }}>
            <div className="flex items-center justify-between pb-3 mb-3" style={{
              borderBottom: isLight ? '1px solid rgba(0, 0, 0, 0.45)' : `1px solid ${P.darkBorder}`
            }}>
              <div>
                <h4 className="hud-title text-sm font-black" style={{ color: isLight ? P.oliveDark : P.sage }}>{selectedRoom} Control Panel</h4>
                <div className="text-[10px]" style={mutedStyle(isLight)}>NEXUS Smart Automation</div>
              </div>
              <span className="text-[10px] font-black px-2.5 py-1 rounded-lg" style={{
                background: isLight ? 'rgba(0, 113, 227, 0.20)' : 'rgba(0, 113, 227, 0.25)',
                color: isLight ? P.oliveDark : P.sage,
                border: isLight ? '1px solid rgba(0, 113, 227, 0.40)' : `1px solid ${P.darkBorder}`,
              }}>
                {activeRoomData.status || 'Optimal'}
              </span>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] font-black uppercase hud-title" style={mutedStyle(isLight)}>Active Devices ({roomDevices.length})</div>
              {roomDevices.map(d => (
                <div key={d._id} className="flex items-center justify-between p-3 rounded-2xl text-xs transition-all" style={{
                  background: isLight ? 'rgba(0, 0, 0, 0.16)' : P.darkCard,
                  border: isLight ? '1px solid rgba(0, 113, 227, 0.30)' : `1px solid ${P.darkBorder}`,
                }}>
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.state ? P.olive : (isLight ? '#D2D2D7' : '#4E6B57') }}></span>
                    <span className="font-bold truncate text-xs" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>{d.name}</span>
                  </div>
                  <button
                    onClick={() => toggleDevice(d._id)}
                    className="px-3.5 py-1.5 rounded-xl text-[10px] font-black transition-all flex-shrink-0"
                    style={d.state ? {
                      background: P.olive,
                      color: '#FFFFFF',
                      boxShadow: '0 3px 10px rgba(0, 113, 227, 0.35)',
                    } : {
                      background: isLight ? 'rgba(0, 0, 0, 0.25)' : P.darkElevated,
                      color: isLight ? P.textMuted : P.darkTextMuted,
                    }}
                  >
                    {d.name.includes('Door') ? (d.state ? 'OPEN' : 'CLOSED') : (d.state ? 'ON' : 'OFF')}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Telemetry Panel */}
      {showOverlayCard && (
        <div className="sm:hidden p-4 rounded-2xl space-y-3" style={panel(isLight)}>
          <div className="flex items-center justify-between pb-2" style={{
            borderBottom: isLight ? '1px solid rgba(0, 0, 0, 0.45)' : `1px solid ${P.darkBorder}`
          }}>
            <h4 className="hud-title text-xs font-black" style={{ color: isLight ? P.oliveDark : P.sage }}>{selectedRoom} Controls</h4>
            <span className="text-[9px] font-black px-2 py-0.5 rounded-md" style={{
              background: isLight ? 'rgba(0, 113, 227, 0.20)' : 'rgba(0, 113, 227, 0.25)',
              color: isLight ? P.oliveDark : P.sage,
              border: isLight ? '1px solid rgba(0, 113, 227, 0.40)' : `1px solid ${P.darkBorder}`,
            }}>
              {activeRoomData.status || 'Optimal'}
            </span>
          </div>

          <div className="space-y-1.5">
            {roomDevices.map(d => (
              <div key={d._id} className="flex items-center justify-between p-2.5 rounded-xl text-xs" style={{
                background: isLight ? 'rgba(0, 0, 0, 0.16)' : P.darkCard,
                border: isLight ? '1px solid rgba(0, 113, 227, 0.30)' : `1px solid ${P.darkBorder}`,
              }}>
                <span className="font-bold truncate pr-2 text-xs" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>{d.name}</span>
                <button
                  onClick={() => toggleDevice(d._id)}
                  className="px-3 py-1 rounded-lg text-[10px] font-black transition-all flex-shrink-0"
                  style={d.state ? {
                    background: P.olive,
                    color: '#FFFFFF',
                  } : {
                    background: isLight ? 'rgba(0, 0, 0, 0.25)' : P.darkElevated,
                    color: isLight ? P.textMuted : P.darkTextMuted,
                  }}
                >
                  {d.name.includes('Door') ? (d.state ? 'OPEN' : 'CLOSED') : (d.state ? 'ON' : 'OFF')}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
