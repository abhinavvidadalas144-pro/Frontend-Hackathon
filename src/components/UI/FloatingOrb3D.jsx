import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const FloatingOrb3D = ({ scale = 1, speed = 1 }) => {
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

    const width = containerRef.current.clientWidth || 300;
    const height = containerRef.current.clientHeight || 300;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x172B36, 0.01);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 10 * scale;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    containerRef.current.appendChild(renderer.domElement);

    // Create glowing sphere geometry
    const sphereGeometry = new THREE.IcosahedronGeometry(2 * scale, 32);
    const sphereMaterial = new THREE.MeshPhongMaterial({
      color: 0xFFC801,
      emissive: 0xFFC801,
      emissiveIntensity: 0.5,
      wireframe: false,
      shininess: 100
    });

    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    scene.add(sphere);

    // Add glowing outer shell
    const shellGeometry = new THREE.IcosahedronGeometry(2.3 * scale, 32);
    const shellMaterial = new THREE.MeshBasicMaterial({
      color: 0xFF9932,
      transparent: true,
      opacity: 0.15,
      wireframe: false
    });

    const shell = new THREE.Mesh(shellGeometry, shellMaterial);
    scene.add(shell);

    // Add rotating wireframe
    const wireGeometry = new THREE.IcosahedronGeometry(2.5 * scale, 16);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x114C5A,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });

    const wireframe = new THREE.Mesh(wireGeometry, wireMaterial);
    scene.add(wireframe);

    // Add floating particles around the orb
    const particleCount = 30;
    const particles = new THREE.Group();
    
    for (let i = 0; i < particleCount; i++) {
      const particleGeometry = new THREE.SphereGeometry(0.1 * scale, 8, 8);
      const particleMaterial = new THREE.MeshBasicMaterial({
        color: Math.random() > 0.5 ? 0xFFC801 : 0xFF9932,
        emissive: Math.random() > 0.5 ? 0xFFC801 : 0xFF9932,
        emissiveIntensity: 0.8
      });

      const particle = new THREE.Mesh(particleGeometry, particleMaterial);
      
      // Random orbit
      const angle = Math.random() * Math.PI * 2;
      const distance = 3.5 * scale + Math.random() * 2 * scale;
      const height = (Math.random() - 0.5) * 3 * scale;
      
      particle.position.set(
        Math.cos(angle) * distance,
        height,
        Math.sin(angle) * distance
      );

      particle.userData.angle = angle;
      particle.userData.distance = distance;
      particle.userData.height = height;
      particle.userData.speed = (Math.random() - 0.5) * 0.01 * speed;
      particle.userData.floatSpeed = (Math.random() - 0.5) * 0.005 * speed;

      particles.add(particle);
    }

    scene.add(particles);

    // Add lights
    const light1 = new THREE.PointLight(0xFFC801, 1.5, 50);
    light1.position.set(5, 5, 5);
    scene.add(light1);

    const light2 = new THREE.PointLight(0xFF9932, 1, 40);
    light2.position.set(-5, 3, 5);
    scene.add(light2);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    // Mouse tracking
    const mouse = { x: 0, y: 0 };

    const handleMouseMove = (event) => {
      const rect = containerRef.current.getBoundingClientRect();
      mouse.x = (event.clientX - rect.left) / width;
      mouse.y = (event.clientY - rect.top) / height;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();

      // Rotate sphere
      sphere.rotation.x = time * 0.1 * speed;
      sphere.rotation.y = time * 0.15 * speed;

      // Rotate wireframe opposite direction
      wireframe.rotation.x = time * 0.08 * speed;
      wireframe.rotation.y = -time * 0.12 * speed;

      // Pulse shell
      shell.scale.set(
        1 + 0.1 * Math.sin(time * 2),
        1 + 0.1 * Math.sin(time * 2),
        1 + 0.1 * Math.sin(time * 2)
      );

      // Update particles
      particles.children.forEach((particle, idx) => {
        particle.userData.angle += particle.userData.speed;
        particle.userData.height += particle.userData.floatSpeed;

        const distance = particle.userData.distance;
        particle.position.x = Math.cos(particle.userData.angle) * distance;
        particle.position.y = particle.userData.height + Math.sin(time + idx) * 0.5 * scale;
        particle.position.z = Math.sin(particle.userData.angle) * distance;

        // Make particles rotate
        particle.rotation.x += 0.01 * speed;
        particle.rotation.y += 0.01 * speed;
      });

      // Mouse interaction
      sphere.rotation.x += (mouse.y - 0.5) * 0.001;
      sphere.rotation.y += (mouse.x - 0.5) * 0.001;

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (containerRef.current && renderer.domElement) {
        try {
          containerRef.current.removeChild(renderer.domElement);
        } catch (e) {
          // Element already removed
        }
      }
      sphereGeometry.dispose();
      sphereMaterial.dispose();
      shellGeometry.dispose();
      shellMaterial.dispose();
      wireGeometry.dispose();
      wireMaterial.dispose();
      renderer.dispose();
    };
  }, [scale, speed]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[250px] flex items-center justify-center select-none overflow-hidden"
    >
      {!webglSupported && (
        <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-forsythia via-deep-saffron to-nocturnal-expedition animate-pulse filter blur-xl opacity-40">
          <div className="absolute inset-8 rounded-full bg-oceanic-noir blur-sm"></div>
        </div>
      )}
    </div>
  );
};

export default FloatingOrb3D;
