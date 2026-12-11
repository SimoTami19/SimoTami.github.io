import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import Scene from './Scene'
import NoiseOverlay from '../ui/NoiseOverlay'
import LoadingScreen from '../ui/LoadingScreen'

// Everything WebGL lives here so it can be code-split away from the light version.
export default function Stage3D({ phone }: { phone: boolean }) {
  return (
    <>
      <LoadingScreen />
      <div className="scene-bg">
        <Canvas
          shadows={{ type: THREE.PCFShadowMap }}
          dpr={phone ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 5, 19], fov: 39, near: 0.1, far: 500 }}
          gl={{ antialias: false, stencil: false, depth: true, toneMapping: THREE.ACESFilmicToneMapping }}
        >
          <color attach="background" args={['#0a0a0d']} />
          <Suspense fallback={null}>
            <Scene lite={phone} />
          </Suspense>
        </Canvas>
      </div>
      {!phone && <NoiseOverlay />}
    </>
  )
}
