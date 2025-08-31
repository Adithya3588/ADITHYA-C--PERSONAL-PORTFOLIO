import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Float } from '@react-three/drei';
import { FloatingGeometry } from './FloatingGeometry';

export const Scene3D = () => {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#FFD700" />
        
        <Stars radius={300} depth={60} count={1000} factor={7} fade />
        
        <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
          <FloatingGeometry
            position={[-4, 2, -5]}
            color="#1e3a8a"
            shape="cube"
            scale={0.8}
            speed={0.5}
          />
        </Float>
        
        <Float speed={2} rotationIntensity={2} floatIntensity={1}>
          <FloatingGeometry
            position={[4, -1, -3]}
            color="#f59e0b"
            shape="sphere"
            scale={0.6}
            speed={0.8}
          />
        </Float>
        
        <Float speed={1} rotationIntensity={0.5} floatIntensity={3}>
          <FloatingGeometry
            position={[2, 3, -7]}
            color="#1e3a8a"
            shape="torus"
            scale={0.5}
            speed={1.2}
          />
        </Float>
        
        <Float speed={1.8} rotationIntensity={1.5} floatIntensity={2}>
          <FloatingGeometry
            position={[-3, -2, -4]}
            color="#f59e0b"
            shape="cube"
            scale={0.4}
            speed={0.7}
          />
        </Float>
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
};