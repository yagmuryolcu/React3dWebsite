import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

function Particles() {
  const mesh = useRef()
  
  const particles = useMemo(() => {
    const count = 200
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 20
    }
    return positions
  }, [])

  useFrame(() => {
    mesh.current.rotation.y += 0.0005
    mesh.current.rotation.x += 0.0003
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach='attributes-position'
          array={particles}
          count={particles.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color='#60a5fa' size={0.05} sizeAttenuation />
    </points>
  )
}

export default function ParticlesBackground() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5] }}
      className='absolute inset-0 w-full h-full'
      style={{ background: '#111827' }}
    >
      <Particles />
    </Canvas>
  )
}