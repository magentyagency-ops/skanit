'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, ContactShadows, Center } from '@react-three/drei';
import * as THREE from 'three';

function Model({ url, scale = 1 }: { url: string; scale?: number }) {
    const { scene } = useGLTF(url);
    const ref = useRef<THREE.Group>(null);

    // Auto-rotate slowly
    useFrame((state, delta) => {
        if (ref.current) {
            // ref.current.rotation.y += delta * 0.2; // Handled by autoRotate on OrbitControls
        }
    });

    return (
        <group ref={ref}>
            <Center>
                <primitive
                    object={scene}
                    scale={scale}
                />
            </Center>
        </group>
    );
}

interface ModelViewerProps {
    url: string;
    scale?: number;
    environment?: string;
    autoRotate?: boolean;
}

// ...
export function ModelViewer({ url, scale = 3.5, environment = 'city', autoRotate = true }: ModelViewerProps) {
    return (
        <div
            style={{ width: '100%', height: '100%', minHeight: 400, position: 'relative', touchAction: 'none' }}
            onWheel={(e) => e.stopPropagation()}
        >
            <Canvas
                camera={{ position: [0, 4, 8], fov: 35 }}
                style={{ background: 'transparent' }}
                dpr={[1, 2]}
            >
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />

                <Suspense fallback={null}>
                    <Model url={url} scale={scale} />
                    <Environment preset={environment as any} />
                    <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
                </Suspense>

                <OrbitControls
                    makeDefault
                    enablePan={false}
                    enableZoom={true}
                    minPolarAngle={0}
                    maxPolarAngle={Math.PI / 2}
                    autoRotate={autoRotate}
                    autoRotateSpeed={1}
                    enableDamping={true}
                    dampingFactor={0.05}
                />
            </Canvas>
        </div>
    );
}

// Preload the model
useGLTF.preload('/models/steak.glb');
