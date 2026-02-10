
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Matrix3DProps {
  color?: string;
  secondaryColor?: string;
}

const Matrix3D: React.FC<Matrix3DProps> = ({ 
  color = '#00ff22', 
  secondaryColor = '#fbff00' 
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const greenMaterialRef = useRef<THREE.PointsMaterial | null>(null);
  const yellowMaterialRef = useRef<THREE.PointsMaterial | null>(null);

  // Effect to update colors when props change
  useEffect(() => {
    if (greenMaterialRef.current && color) {
      greenMaterialRef.current.color.set(color);
    }
    if (yellowMaterialRef.current && secondaryColor) {
      yellowMaterialRef.current.color.set(secondaryColor);
    }
  }, [color, secondaryColor]);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;
    let frameId: number;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: false,
      powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    // --- Create Square Particle Texture ---
    const createSquareTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff'; // Always white texture, color is applied via material
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ffffff';
        ctx.fillRect(16, 16, 32, 32);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const particleTexture = createSquareTexture();

    // --- Particle System Configuration ---
    const particleCount = 12000;
    
    const createParticles = (count: number, colorVal: string, size: number, speedMultiplier: number) => {
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(count * 3);
      const velocities = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 60;     
        positions[i * 3 + 1] = (Math.random() - 0.5) * 40; 
        positions[i * 3 + 2] = (Math.random() - 0.5) * 100; 
        velocities[i] = (0.05 + Math.random() * 0.15) * speedMultiplier;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        size: size,
        map: particleTexture,
        transparent: true,
        opacity: 0.6,
        color: new THREE.Color(colorVal),
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
        depthWrite: false
      });

      return { points: new THREE.Points(geometry, material), geometry, velocities, material };
    };

    // 90% Primary, 10% Secondary
    const primaryGroup = createParticles(Math.floor(particleCount * 0.9), color, 0.12, 1);
    const secondaryGroup = createParticles(Math.floor(particleCount * 0.1), secondaryColor, 0.15, 1.4);

    greenMaterialRef.current = primaryGroup.material;
    yellowMaterialRef.current = secondaryGroup.material;

    scene.add(primaryGroup.points);
    scene.add(secondaryGroup.points);

    // --- Interaction Logic ---
    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) - 0.5;
      mouseY = (e.clientY / window.innerHeight) - 0.5;
    };
    window.addEventListener('mousemove', onMouseMove);

    // --- Animation Loop ---
    const animateGroup = (group: { geometry: THREE.BufferGeometry, velocities: Float32Array }) => {
      const posArray = group.geometry.attributes.position.array as Float32Array;
      const count = posArray.length / 3;
      for (let i = 0; i < count; i++) {
        posArray[i * 3 + 2] += group.velocities[i];
        if (posArray[i * 3 + 2] > 5) {
          posArray[i * 3 + 2] = -95;
          posArray[i * 3] = (Math.random() - 0.5) * 60;
          posArray[i * 3 + 1] = (Math.random() - 0.5) * 40;
        }
      }
      group.geometry.attributes.position.needsUpdate = true;
    };

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      
      animateGroup(primaryGroup);
      animateGroup(secondaryGroup);

      camera.position.x += (mouseX * 5 - camera.position.x) * 0.05;
      camera.position.y += (-mouseY * 5 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      primaryGroup.geometry.dispose();
      primaryGroup.points.material.dispose();
      secondaryGroup.geometry.dispose();
      secondaryGroup.points.material.dispose();
      particleTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="fixed top-0 left-0 w-full h-full z-0 overflow-hidden bg-black transition-colors duration-1000" 
      aria-hidden="true"
    />
  );
};

export default Matrix3D;
