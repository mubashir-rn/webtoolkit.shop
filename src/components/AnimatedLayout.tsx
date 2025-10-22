import { ReactNode, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import ThreeBackground from './ThreeBackground';

interface AnimatedLayoutProps {
  children: ReactNode;
}

const AnimatedLayout = ({ children }: AnimatedLayoutProps) => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Canvas dpr={[1, 2]}>
          <Suspense fallback={null}>
            <ThreeBackground />
          </Suspense>
        </Canvas>
      </div>
      <div className="relative z-10 h-full overflow-y-auto">
        {children}
      </div>
    </div>
  );
};

export default AnimatedLayout;
