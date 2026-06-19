import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sky } from '@react-three/drei';
import Scenery from "@/Scenery";
import { type CameraProps } from '@react-three/fiber';
import * as THREE from 'three';

export default function App() {

    const camera: CameraProps = {
        position: [3.5, 10, 10],
        fov: 50,
    };

    return (
        <div style={{ width: '100vw', height: '100vh' }}>
            <Canvas
                camera={camera}
                onCreated={(state) => state.camera.lookAt(new THREE.Vector3(3.5, 0, 3.5))}
            >
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />

                <Sky sunPosition={[10, 10, 5]} />

                <OrbitControls target={[3.5, 0, 3.5]} />

                <Scenery />
            </Canvas>
        </div>
    );
}