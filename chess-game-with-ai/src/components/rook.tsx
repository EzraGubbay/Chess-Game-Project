import * as THREE from 'three';
import { useMemo } from 'react';

const offWhite = "#D0D0D0";

const Rook = ({ pieceColor = offWhite, proportion = 0.3, crenellations = 4, ...props }) => {
    const points = useMemo(() => {
    return [
        new THREE.Vector2(0, 0),                 // Bottom center
        new THREE.Vector2(proportion, 0),                 // Base outer edge
        new THREE.Vector2(proportion, proportion * 0.25),          // Base straight edge
        new THREE.Vector2(proportion * 0.875, proportion * 0.5),   // Taper start
        new THREE.Vector2(proportion * 0.625, proportion * 0.75),  // Lower stem
        new THREE.Vector2(proportion * 0.5, proportion * 2.0),     // Middle stem
        new THREE.Vector2(proportion * 0.625, proportion * 3.0),   // Upper stem
        new THREE.Vector2(proportion * 0.875, proportion * 3.125), // Collar bottom
        new THREE.Vector2(proportion * 1.0, proportion * 3.25),    // Base of the parapet (widest part)
        new THREE.Vector2(proportion * 1.0, proportion * 3.7),     // Outer top edge
        new THREE.Vector2(proportion * 1.04, proportion * 4.0),
        new THREE.Vector2(proportion * 0.75, proportion * 4.0),    // Inner top edge (creates the rim)
        new THREE.Vector2(proportion * 0.75, proportion * 3.5),    // Inner floor of the top section
        new THREE.Vector2(0, proportion * 3.5)            // Center floor (closes the mesh)
    ];
    }, [proportion]);

    const teeth = useMemo(() => {
        const items = [];

        const step = (Math.PI * 2) / crenellations

        for (let i = 0; i < crenellations; i++) {
            items.push(
                <group key={i} rotation={[0, i * step, 0]}>
                    <mesh
                        geometry={crenellation(proportion, crenellations)}
                        position={[0, proportion * 4.0, 0]}
                        rotation={[-Math.PI / 2, 0, 0]}
                    >
                        <meshStandardMaterial color={pieceColor} roughness={0.2} metalness={0.1} />
                    </mesh>
                </group>
            );
        }
        return items;
    }, [proportion, crenellations]);

    return (
        <group {...props}>
            <mesh>
                <latheGeometry args={[points, 32]} />
                <meshStandardMaterial
                    color={pieceColor}
                    roughness={0.2}
                    metalness={0.1}
                />
            </mesh>

            {teeth}
        </group>
    );
};

const crenellation = (a = 0.3, crenellations = 4, angleSpan = Math.PI / crenellations) => {

    const shape = new THREE.Shape();
    shape.absarc(0, 0, a * 0.75, -angleSpan / 2, angleSpan / 2, false);
    shape.absarc(0, 0, a * 1.0, angleSpan / 2, -angleSpan / 2, true);

    const extrudeSettings = {
        depth: a * 0.25,
        bevelEnabled: false,
        curveSegments: 16,
    };

    return new THREE.ExtrudeGeometry(shape, extrudeSettings);
}

export default Rook;