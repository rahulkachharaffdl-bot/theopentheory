import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface FloatingGeometry3DProps {
  className?: string;
  variant?: 'golden' | 'frosted' | 'dual';
}

export function FloatingGeometry3D({ 
  className = '', 
  variant = 'golden' 
}: FloatingGeometry3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 300;
    const height = container.clientHeight || 300;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 4.2);

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: 'low-power' 
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    // MATERIALS
    const brassMaterial = new THREE.MeshStandardMaterial({
      color: '#B28B61',
      roughness: 0.3,
      metalness: 0.85,
    });

    const wireframeBrassMaterial = new THREE.MeshBasicMaterial({
      color: '#D4AF37',
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });

    const frostedGlassMaterial = new THREE.MeshPhysicalMaterial({
      color: '#172A45',
      roughness: 0.2,
      metalness: 0.2,
      transmission: 0.8,
      transparent: true,
      opacity: 0.6,
      ior: 1.45,
    });

    const group = new THREE.Group();
    scene.add(group);

    // GEOMETRIES ACCORDING TO VARIANT
    if (variant === 'golden' || variant === 'dual') {
      // Faceted Icosahedron with inner wireframe
      const icosaGeo = new THREE.IcosahedronGeometry(0.9, 0);
      const icosa = new THREE.Mesh(icosaGeo, brassMaterial);
      group.add(icosa);

      const wireGeo = new THREE.IcosahedronGeometry(1.08, 0);
      const wire = new THREE.Mesh(wireGeo, wireframeBrassMaterial);
      group.add(wire);
    }

    if (variant === 'frosted' || variant === 'dual') {
      // Architectural Torus Ring
      const ringGeo = new THREE.TorusGeometry(1.35, 0.025, 16, 48);
      const ring = new THREE.Mesh(ringGeo, brassMaterial);
      ring.rotation.x = Math.PI / 3;
      group.add(ring);

      const octaGeo = new THREE.OctahedronGeometry(0.7, 0);
      const octa = new THREE.Mesh(octaGeo, frostedGlassMaterial);
      octa.position.set(0.3, 0.2, 0.2);
      group.add(octa);
    }

    // LIGHTING
    const ambientLight = new THREE.AmbientLight('#FFFFFF', 1.0);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight('#FFF5EB', 2.2);
    dirLight1.position.set(3, 4, 3);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight('#172A45', 1.2);
    dirLight2.position.set(-3, -2, -2);
    scene.add(dirLight2);

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const delta = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        group.rotation.x = delta * 0.25 + mouseY * 0.35;
        group.rotation.y = delta * 0.35 + mouseX * 0.45;
        group.position.y = Math.sin(delta * 0.8) * 0.08;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      scene.clear();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div 
      ref={mountRef} 
      className={`pointer-events-none select-none ${className}`} 
      aria-hidden="true"
    />
  );
}

