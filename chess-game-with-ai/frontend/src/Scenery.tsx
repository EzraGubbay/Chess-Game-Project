import Pawn from '@/components/pawn';
import Rook from '@/components/rook';

const resolveColor = (index) => {
    return (index % 2 === 0) ? "brown" : "white";
};

const Box = ({ position }) => {
    
    return (
        <group position={position}>
            <mesh position={[0, 0.5, 0]}>
                <boxGeometry args={[1, 0.25, 1]} />
                <meshStandardMaterial color={resolveColor(position[0] + position[2])} />
            </mesh>
        </group>
    );
};

const offWhite = "#D0D0D0";

const Board = () => {

    const boardBoxes = Array.from({ length: 64 }).map((_, index) => {
        return <Box position={[index % 8, 0, Math.floor(index / 8)]} />
    })

    const blackPawns = Array.from({ length: 8 }).map((_, index) => {
        return <Pawn position={[index, 0.65, 1]} pieceColor={"#555555"} proportion={0.75} />
    })

    const whitePawns = Array.from({ length: 8 }).map((_, index) => {
        return <Pawn position={[index, 0.65, 6]} pieceColor={offWhite} proportion={0.75} />
    })

    return (
        <>
        {boardBoxes}
        {blackPawns}
        {whitePawns}
        <Rook position={[0, 0.65, 0]} pieceColor={offWhite} />
        <Rook position={[1, 0.65, 0]} />
        </>
    );
};

export default function Scenery() {

    return (
        <>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
                <planeGeometry args={[50, 50]} />
                <meshStandardMaterial color="#556B2F" />
            </mesh>

            <Board />

            {/* {Array.from({ length: 8 }).map((_, index) => {
                return <Pawn position={[index, 1, 1]} />
            })} */}


        </>
    );
}