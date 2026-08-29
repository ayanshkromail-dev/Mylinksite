import { useEffect, useRef } from "react"
import * as THREE from "three"
import { useTheme } from "@/hooks/useTheme"
import { useParallax } from "@/hooks/useParallax"

export function ParticleField() {
  const mountRef = useRef<HTMLDivElement>(null)
  const parallaxRef = useParallax<HTMLDivElement>(0.2)
  const { theme } = useTheme()
  const particlesRef = useRef<THREE.Points | null>(null)

  // Merge the two refs (mount target + parallax target) onto the same node.
  const setRefs = (node: HTMLDivElement | null) => {
    mountRef.current = node
    parallaxRef.current = node
  }

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const isMobile = window.innerWidth < 768
    const particleCount = isMobile ? 300 : 800

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000
    )
    camera.position.z = 60

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    mount.appendChild(renderer.domElement)

    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 140
      positions[i * 3 + 1] = (Math.random() - 0.5) * 90
      positions[i * 3 + 2] = (Math.random() - 0.5) * 80
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))

    const material = new THREE.PointsMaterial({
      size: 0.55,
      transparent: true,
      opacity: theme === "dark" ? 0.85 : 0.35,
      color: theme === "dark" ? 0x5fe4ff : 0x2a3542,
    })

    const points = new THREE.Points(geometry, material)
    particlesRef.current = points
    scene.add(points)

    let rafId: number
    const animate = () => {
      points.rotation.y += 0.0006
      points.rotation.x += 0.0002
      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }
    animate()

    const handleResize = () => {
      if (!mount) return
      camera.aspect = mount.clientWidth / mount.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mount.clientWidth, mount.clientHeight)
    }
    window.addEventListener("resize", handleResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", handleResize)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // React to theme changes without rebuilding the whole scene.
  useEffect(() => {
    const points = particlesRef.current
    if (!points) return
    const material = points.material as THREE.PointsMaterial
    material.color.set(theme === "dark" ? 0x5fe4ff : 0x2a3542)
    material.opacity = theme === "dark" ? 0.85 : 0.35
  }, [theme])

  return (
    <div
      ref={setRefs}
      className="absolute inset-0 z-[1] pointer-events-none"
      aria-hidden="true"
    />
  )
}
