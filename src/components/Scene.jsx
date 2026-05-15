import {useRef, useState} from 'react';
import { Canvas ,useFrame} from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function Diamond({ isHovered }){

    const meshRef = useRef();
 
    useFrame(() => {
    if (!isHovered) {
      meshRef.current.rotation.y += 0.01
      meshRef.current.rotation.x += 0.005
    }
  })
    return(
        <mesh ref={meshRef}>

            <icosahedronGeometry args={[2,0]}/>
            <meshStandardMaterial color="#88ccff" wireframe />
        </mesh>
    )
}

export default function Scene(){

    const [isHovered, setIsHovered]= useState(false);

    return(
        <Canvas camera={ {position : [0,0,5]}}>
            onPointerEnter={() => setIsHovered(true)}
            onPointerLeave={() => setIsHovered(false)}

        <ambientLight intensity={0.5}/>
        <directionalLight position={[10,10,5]} />
        <Diamond isHovered={isHovered}/>
        <OrbitControls maxDistance={9} minDistance={3} />
        </Canvas>
    )
}