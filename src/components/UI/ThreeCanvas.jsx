import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const ThreeCanvas = () => {
  const containerRef = useRef(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;

    try {
      const canvas = document.createElement('canvas');
      const support = !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
      if (!support) {
        setWebglSupported(false);
        return;
      }
    } catch (e) {
      setWebglSupported(false);
      return;
    }

    const width = containerRef.current.clientWidth || 500;
    const height = containerRef.current.clientHeight || 500;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0f1b24, 0.025);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 14);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x0f1b24, 0);
    containerRef.current.appendChild(renderer.domElement);

    const sceneGroup = new THREE.Group();
    scene.add(sceneGroup);

    const coreGeometry = new THREE.SphereGeometry(1.8, 64, 64);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffcc33,
      emissive: 0xffd96f,
      emissiveIntensity: 0.95,
      roughness: 0.12,
      metalness: 0.15,
      transmission: 0.1,
      clearcoat: 0.35,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.98
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    sceneGroup.add(core);

    const innerGlowGeometry = new THREE.SphereGeometry(2.4, 32, 32);
    const innerGlowMaterial = new THREE.MeshBasicMaterial({
      color: 0xffc44f,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide
    });
    const innerGlow = new THREE.Mesh(innerGlowGeometry, innerGlowMaterial);
    sceneGroup.add(innerGlow);

    const outerFrameGeometry = new THREE.IcosahedronGeometry(3.3, 4);
    const outerFrameMaterial = new THREE.LineBasicMaterial({
      color: 0xffcc33,
      transparent: true,
      opacity: 0.55,
      linewidth: 2
    });
    const outerFrame = new THREE.LineSegments(new THREE.EdgesGeometry(outerFrameGeometry), outerFrameMaterial);
    sceneGroup.add(outerFrame);

    const arcMaterial = new THREE.LineBasicMaterial({
      color: 0xffcc33,
      transparent: true,
      opacity: 0.28
    });
    const createArc = (radius, aStart, aEnd, tiltX, tiltY) => {
      const points = [];
      for (let i = 0; i <= 120; i++) {
        const angle = aStart + (i / 120) * (aEnd - aStart);
        points.push(new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius,
          0
        ));
      }
      const arcGeom = new THREE.BufferGeometry().setFromPoints(points);
      const arc = new THREE.Line(arcGeom, arcMaterial);
      arc.rotation.x = tiltX;
      arc.rotation.y = tiltY;
      return arc;
    };
    const arcGroup = new THREE.Group();
    arcGroup.add(createArc(4.9, -1.2, 1.9, 0.65, 0.1));
    arcGroup.add(createArc(5.3, 0.4, 4.3, 0.55, 1.2));
    arcGroup.add(createArc(5.7, -0.8, 2.4, 1.2, -0.5));
    sceneGroup.add(arcGroup);

    const particleTexture = (() => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 204, 100, 1)');
      gradient.addColorStop(0.15, 'rgba(255, 204, 100, 0.8)');
      gradient.addColorStop(0.35, 'rgba(255, 153, 50, 0.45)');
      gradient.addColorStop(1, 'rgba(23, 43, 54, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(canvas);
    })();

    const particleCount = 180;
    const particleGeom = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSizes = new Float32Array(particleCount);
    const particleVelocities = [];

    for (let i = 0; i < particleCount; i++) {
      const radius = 4.2 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
      particleSizes[i] = 0.18 + Math.random() * 0.25;
      particleVelocities.push({
        x: (Math.random() - 0.5) * 0.01,
        y: (Math.random() - 0.5) * 0.01,
        z: (Math.random() - 0.5) * 0.01
      });
    }

    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeom.setAttribute('size', new THREE.BufferAttribute(particleSizes, 1));

    const particleMat = new THREE.PointsMaterial({
      size: 0.28,
      map: particleTexture || undefined,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.85
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    sceneGroup.add(particles);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambientLight);

    const pointLightA = new THREE.PointLight(0xffc46b, 1.2, 35);
    pointLightA.position.set(5, 4, 8);
    scene.add(pointLightA);

    const pointLightB = new THREE.PointLight(0x59d6d3, 0.55, 40);
    pointLightB.position.set(-5, -2, 8);
    scene.add(pointLightB);

    const currentContainer = containerRef.current;
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (event) => {
      if (!currentContainer) return;
      const rect = currentContainer.getBoundingClientRect();
      mouse.targetX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.targetY = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };
    currentContainer.addEventListener('mousemove', handleMouseMove);

    let frameId;
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      sceneGroup.rotation.y = elapsed * 0.06 + mouse.x * 0.18;
      sceneGroup.rotation.x = mouse.y * 0.1;
      arcGroup.rotation.y = elapsed * 0.13;
      arcGroup.rotation.x = Math.sin(elapsed * 0.08) * 0.1;
      outerFrame.rotation.y = elapsed * 0.05;

      core.scale.setScalar(1 + Math.sin(elapsed * 2.3) * 0.028);
      innerGlow.scale.setScalar(1 + Math.sin(elapsed * 2.0) * 0.02);

      const positionsAttr = particleGeom.attributes.position;
      const posArr = positionsAttr.array;
      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        posArr[idx] += particleVelocities[i].x;
        posArr[idx + 1] += particleVelocities[i].y;
        posArr[idx + 2] += particleVelocities[i].z;
        const distance = Math.sqrt(posArr[idx] ** 2 + posArr[idx + 1] ** 2 + posArr[idx + 2] ** 2);
        if (distance > 6.8 || distance < 4.0) {
          particleVelocities[i].x *= -1;
          particleVelocities[i].y *= -1;
          particleVelocities[i].z *= -1;
        }
      }
      positionsAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!currentContainer) return;
      const w = currentContainer.clientWidth;
      const h = currentContainer.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      if (currentContainer) {
        currentContainer.removeEventListener('mousemove', handleMouseMove);
        if (renderer.domElement.parentNode === currentContainer) {
          currentContainer.removeChild(renderer.domElement);
        }
      }
      window.removeEventListener('resize', handleResize);
      coreGeometry.dispose();
      coreMaterial.dispose();
      innerGlowGeometry.dispose();
      innerGlowMaterial.dispose();
      outerFrameGeometry.dispose();
      outerFrameMaterial.dispose();
      arcGroup.children.forEach((child) => child.geometry.dispose());
      arcMaterial.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[400px] md:min-h-[550px] flex items-center justify-center select-none overflow-hidden"
    >
      {!webglSupported && (
        <div className="relative w-72 h-72 rounded-full bg-gradient-to-tr from-forsythia via-deep-saffron to-nocturnal-expedition animate-pulse-slow filter blur-xl opacity-40">
          <div className="absolute inset-8 rounded-full bg-oceanic-noir blur-sm"></div>
        </div>
      )}
      <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-transparent via-transparent to-oceanic-noir/90"></div>
    </div>
  );
};

export default ThreeCanvas;
