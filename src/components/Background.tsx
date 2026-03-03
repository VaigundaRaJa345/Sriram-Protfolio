"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function GridPoints() {
    const ref = useRef<THREE.Points>(null!);

    // Create a grid of points
    const [positions] = useMemo(() => {
        const pos = new Float32Array(2000 * 3);
        for (let i = 0; i < 2000; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 50;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        return [pos];
    }, []);

    useFrame((state) => {
        const { mouse } = state;
        if (ref.current) {
            // Subtle parallax based on mouse
            ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, mouse.y * 0.1, 0.1);
            ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, mouse.x * 0.1, 0.1);
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#333"
                    size={0.05}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
}

export default function Background() {
    return (
        <div className="fixed inset-0 -z-10 bg-charcoal">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                <GridPoints />
            </Canvas>
        </div>
    );
}
