import * as THREE from 'three';
import { useMemo } from 'react';

const Pawn = (props) => {
    const a = 0.3;
    const points = useMemo(() => {
        return [
        new THREE.Vector2(0, 0),                 // Bottom center
        new THREE.Vector2(a, 0),                 // Base outer edge (originally 0.8, 0)
        new THREE.Vector2(a, a * 0.25),          // Base straight edge (originally 0.8, 0.2)
        new THREE.Vector2(a * 0.875, a * 0.375), // Base inward curve (originally 0.7, 0.3)
        new THREE.Vector2(a * 0.5, a * 0.625),   // Lower stem (originally 0.4, 0.5)
        new THREE.Vector2(a * 0.375, a * 1.5),   // Middle stem (originally 0.3, 1.2)
        new THREE.Vector2(a * 0.3125, a * 2.25), // Upper stem / narrowest point (0.25, 1.8)
        new THREE.Vector2(a * 0.625, a * 2.375), // Collar bottom edge (originally 0.5, 1.9)
        new THREE.Vector2(a * 0.625, a * 2.625), // Collar top edge (originally 0.5, 2.1)
        new THREE.Vector2(a * 0.25, a * 2.75),   // Neck (originally 0.2, 2.2)
        new THREE.Vector2(a * 0.75, a * 3.25),   // Head bottom curve (originally 0.6, 2.6)
        new THREE.Vector2(a * 0.5, a * 4),       // Head top curve (originally 0.4, 3.2)
        new THREE.Vector2(0, a * 4.125)          // Top center closes the mesh (0, 3.3)
        ];
  }, [a]);

    return (
        <mesh {...props}>
            <latheGeometry args={[points, 32]} />
            <meshStandardMaterial
                color={props.pieceColor}
                roughness={0.2}
                metalness={0.1}
            />
        </mesh>
    );
};

export default Pawn;