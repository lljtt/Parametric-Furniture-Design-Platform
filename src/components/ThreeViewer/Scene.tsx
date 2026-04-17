import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment, Grid } from '@react-three/drei';
import { TableModel } from './TableModel';
import { useTableStore } from '../../store/useTableStore';

export const Scene: React.FC = () => {
  const parameters = useTableStore((state) => state.parameters);
  const isCapturing = useTableStore((state) => state.isCapturing);

  return (
    <div className="w-full h-full bg-slate-50 rounded-xl overflow-hidden border border-slate-200 shadow-inner relative">
      <Canvas
        shadows
        camera={{ position: [2, 2, 2], fov: 45 }}
        gl={{ preserveDrawingBuffer: true, alpha: true }} // Required for screenshots and transparency
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          <TableModel parameters={parameters} />
          
          {!isCapturing && (
            <>
              <ContactShadows 
                position={[0, -parameters.legHeight * 0.001 - 0.025, 0]} 
                opacity={0.4} 
                scale={10} 
                blur={2} 
                far={4.5} 
              />
              
              <Grid 
                infiniteGrid 
                fadeDistance={10} 
                fadeStrength={5} 
                sectionSize={1} 
                sectionThickness={1} 
                sectionColor="#94a3b8" 
                cellColor="#cbd5e1"
                position={[0, -parameters.legHeight * 0.001 - 0.025, 0]}
              />
            </>
          )}
          
          <Environment preset="city" />
        </Suspense>
        
        <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.75} />
      </Canvas>
      
      {!isCapturing && (
        <div className="absolute bottom-4 left-4 pointer-events-none">
          <div className="bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-slate-200 shadow-sm text-[10px] font-mono text-slate-500 uppercase tracking-wider">
            交互式 3D 预览
          </div>
        </div>
      )}
    </div>
  );
};
