import { Edges, GradientTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Group } from 'three'

type DieShape = 'box' | 'tetrahedron' | 'octahedron' | 'dodecahedron' | 'icosahedron'

type AnimationState = {
  startRot: [number, number, number]
  targetRot: [number, number, number]
  start: number
  duration: number
  active: boolean
}

interface Props {
  color: string
  accent: string
  size: number
  shape: DieShape
  rollSeed: number
  emissive?: string
  metalness?: number
}

const randomRotation = (): [number, number, number] => [
  Math.PI * 4 * Math.random(),
  Math.PI * 4 * Math.random(),
  Math.PI * 4 * Math.random(),
]

export function ThreeDie({ color, accent, size, shape, rollSeed, emissive = '#201508', metalness = 0.35 }: Props) {
  const dieRef = useRef<Group>(null)
  const [animation, setAnimation] = useState<AnimationState | null>(null)

  useEffect(() => {
    const group = dieRef.current
    if (!group) return

    const { x, y, z } = group.rotation
    setAnimation({
      startRot: [x, y, z],
      targetRot: randomRotation(),
      start: performance.now(),
      duration: 1100 + Math.random() * 500,
      active: true,
    })
  }, [rollSeed])

  useFrame(() => {
    if (!animation || !animation.active || !dieRef.current) return

    const now = performance.now()
    const t = Math.min((now - animation.start) / animation.duration, 1)
    const eased = 1 - Math.pow(1 - t, 3)
    const [sx, sy, sz] = animation.startRot
    const [tx, ty, tz] = animation.targetRot

    dieRef.current.rotation.set(
      sx + (tx - sx) * eased,
      sy + (ty - sy) * eased,
      sz + (tz - sz) * eased,
    )

    if (t >= 1) {
      setAnimation((prev) => (prev ? { ...prev, active: false } : null))
    }
  })

  const geometry = useMemo(() => {
    switch (shape) {
      case 'tetrahedron':
        return <tetrahedronGeometry args={[1]} />
      case 'octahedron':
        return <octahedronGeometry args={[1]} />
      case 'dodecahedron':
        return <dodecahedronGeometry args={[1]} />
      case 'icosahedron':
        return <icosahedronGeometry args={[1]} />
      default:
        return <boxGeometry args={[1, 1, 1]} />
    }
  }, [shape])

  return (
    <group ref={dieRef} scale={size}>
      <mesh castShadow receiveShadow>
        {geometry}
        <meshPhysicalMaterial
          color={color}
          metalness={metalness}
          roughness={0.35}
          clearcoat={0.2}
          emissive={emissive}
          emissiveIntensity={0.2}
        >
          <GradientTexture stops={[0, 0.5, 1]} colors={[accent, color, '#f9e4c8']} size={256} />
        </meshPhysicalMaterial>
        <Edges scale={1.02} color="#f4e6c2" threshold={15} />
      </mesh>
    </group>
  )
}
