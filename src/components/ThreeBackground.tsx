import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';

const particlesCount = 5000;
const particles = new Float32Array(particlesCount * 3);

// Initialize particles with random positions and sizes
for (let i = 0; i < particlesCount; i++) {
  const i3 = i * 3;
  particles[i3] = (Math.random() - 0.5) * 10;
  particles[i3 + 1] = (Math.random() - 0.5) * 10;
  particles[i3 + 2] = (Math.random() - 0.5) * 10;
  // size attribute removed; we control size via material
}

const ThreeBackground = () => {
  const meshRef = useRef<THREE.Points>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const { camera } = useThree();

  // Fixed visuals (customizer removed)
  const particleSize = 0.25;
  const particleSpeed = 0.6;
  const particleColor = '#4f46e5';
  const backgroundColor = '#0b1020';

  // Set up the scene
  useEffect(() => {
    camera.position.z = 5;
    // Soften background color for nicer contrast
    if ((camera as any).background !== undefined) {
      // no-op for camera background
    }
    // Set renderer background via CSS by targeting the canvas parent; handled by Canvas container
    
    // Handle mouse movement
    const handleMouseMove = (event: MouseEvent) => {
      mouse.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: - (event.clientY / window.innerHeight) * 2 + 1
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [camera]);

  // Animation loop
  useFrame(() => {
    if (!meshRef.current) return;

    const time = Date.now() * 0.001;
    const positions = meshRef.current.geometry.attributes.position.array as Float32Array;

    // Update particle positions
    for (let i = 0; i < particlesCount; i++) {
      const i3 = i * 3;
      
      // Create a gentle floating motion
      positions[i3 + 1] += Math.sin(time + i * 0.1) * 0.0005 * particleSpeed;
      
      // Attract particles to mouse position
      const dx = mouse.current.x * 5 - positions[i3];
      const dy = mouse.current.y * 5 - positions[i3 + 1];
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < 5) {
        const force = (1 - dist / 5) * 0.1 * particleSpeed;
        positions[i3] += dx * force;
        positions[i3 + 1] += dy * force;
      }
      
      // Reset particles that drift too far
      if (Math.abs(positions[i3]) > 10 || Math.abs(positions[i3 + 1]) > 10 || Math.abs(positions[i3 + 2]) > 10) {
        positions[i3] = (Math.random() - 0.5) * 10;
        positions[i3 + 1] = (Math.random() - 0.5) * 10;
        positions[i3 + 2] = (Math.random() - 0.5) * 10;
      }
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true;
    
    // Rotate the entire scene for a dynamic effect
    meshRef.current.rotation.x = time * 0.1;
    meshRef.current.rotation.y = time * 0.15;
  });

  return (
    <group>
      <points ref={meshRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlesCount}
            array={particles}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={particleSize}
          color={particleColor}
          sizeAttenuation={true}
          transparent={true}
          opacity={0.9}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      {/* Subtle gradient plane behind particles for visual depth */}
      <mesh position={[0, 0, -6]}>
        <planeGeometry args={[30, 30]} />
        <meshBasicMaterial color={backgroundColor} />
      </mesh>
    </group>
  );
};

export default ThreeBackground;
