import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const PARTICLE_COUNT = 500
const MAX_LINE_SEGMENTS = 6000
const LINE_DIST = 2.4        // max distance to draw a connection line
const REPEL_RADIUS = 2.8     // mouse repulsion radius (world units)
const REPEL_STRENGTH = 0.009

export default function ThreeBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // ── Renderer ───────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(canvas.clientWidth, canvas.clientHeight)
    renderer.setClearColor(0x000000, 0)

    // ── Scene & Camera ─────────────────────────────────────────────
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, canvas.clientWidth / canvas.clientHeight, 0.1, 100)
    camera.position.z = 7

    // ── Wireframe group (receives mouse parallax) ──────────────────
    const wfGroup = new THREE.Group()
    scene.add(wfGroup)

    // Shell 1: inner icosahedron — most visible, breathing pulse
    const sh1Geo = new THREE.IcosahedronGeometry(1.9, 1)
    const sh1Mat = new THREE.MeshBasicMaterial({ color: 0xC8832A, wireframe: true, transparent: true, opacity: 0.22 })
    const sh1 = new THREE.Mesh(sh1Geo, sh1Mat)
    wfGroup.add(sh1)

    // Shell 2: mid octahedron — counter-rotates
    const sh2Geo = new THREE.OctahedronGeometry(3.4, 1)
    const sh2Mat = new THREE.MeshBasicMaterial({ color: 0xC8832A, wireframe: true, transparent: true, opacity: 0.07 })
    const sh2 = new THREE.Mesh(sh2Geo, sh2Mat)
    wfGroup.add(sh2)

    // Shell 3: large outer icosahedron — very slow, very faint
    const sh3Geo = new THREE.IcosahedronGeometry(5.8, 0)
    const sh3Mat = new THREE.MeshBasicMaterial({ color: 0xC8832A, wireframe: true, transparent: true, opacity: 0.03 })
    const sh3 = new THREE.Mesh(sh3Geo, sh3Mat)
    wfGroup.add(sh3)

    // ── Particle physics arrays ────────────────────────────────────
    // pos, vel, home all flat Float32Arrays for cache efficiency
    const pPos  = new Float32Array(PARTICLE_COUNT * 3)
    const pVel  = new Float32Array(PARTICLE_COUNT * 3)
    const pHome = new Float32Array(PARTICLE_COUNT * 3)

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Distribute on sphere shell r = [3.5, 7.0], z squished for screen feel
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)
      const r     = 3.5 + Math.random() * 3.5
      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta) * 0.65  // squish vertically
      const z = (Math.random() - 0.5) * 3.5
      pPos[i*3]=x;  pPos[i*3+1]=y;  pPos[i*3+2]=z
      pHome[i*3]=x; pHome[i*3+1]=y; pHome[i*3+2]=z
      pVel[i*3]   = (Math.random()-0.5)*0.003
      pVel[i*3+1] = (Math.random()-0.5)*0.003
      pVel[i*3+2] = (Math.random()-0.5)*0.0015
    }

    const ptGeo = new THREE.BufferGeometry()
    ptGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    const ptMat = new THREE.PointsMaterial({
      color: 0xC8832A, size: 0.045, transparent: true, opacity: 0.75, sizeAttenuation: true,
    })
    scene.add(new THREE.Points(ptGeo, ptMat))

    // ── Network line buffer ────────────────────────────────────────
    const linePos = new Float32Array(MAX_LINE_SEGMENTS * 6) // 2 verts × 3 coords
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3))
    lineGeo.setDrawRange(0, 0)
    const lineMat = new THREE.LineBasicMaterial({ color: 0xC8832A, transparent: true, opacity: 0.1 })
    scene.add(new THREE.LineSegments(lineGeo, lineMat))

    // ── Mouse & scroll state ───────────────────────────────────────
    const mouse = { nx: 0, ny: 0 }
    const parallax = { x: 0, y: 0 }
    const mWorld = new THREE.Vector3()
    const _tmp   = new THREE.Vector3()
    let scrollY = 0

    const onMouseMove = (e) => {
      mouse.nx = (e.clientX / window.innerWidth)  * 2 - 1
      mouse.ny = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    const onScroll = () => { scrollY = window.scrollY }
    const onResize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }

    // Click burst — particles near click explode outward then spring back
    const onPointerDown = (e) => {
      if (e.clientY > window.innerHeight * 0.95) return
      _tmp.set(mouse.nx, mouse.ny, 0.5).unproject(camera)
      _tmp.sub(camera.position).normalize()
      const dist = -camera.position.z / _tmp.z
      const cx = camera.position.x + _tmp.x * dist
      const cy = camera.position.y + _tmp.y * dist
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const dx = pPos[i*3] - cx, dy = pPos[i*3+1] - cy
        const d = Math.sqrt(dx*dx + dy*dy)
        if (d < REPEL_RADIUS * 1.6 && d > 0.01) {
          const f = (1 - d / (REPEL_RADIUS * 1.6)) * 0.04
          pVel[i*3]   += (dx/d)*f
          pVel[i*3+1] += (dy/d)*f
        }
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('pointerdown', onPointerDown)

    // ── Animation loop ─────────────────────────────────────────────
    let animId
    const clock = new THREE.Clock()
    const LINE_DIST_SQ = LINE_DIST * LINE_DIST

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      // Mouse world position (intersect at z=0 plane)
      _tmp.set(mouse.nx, mouse.ny, 0.5).unproject(camera)
      _tmp.sub(camera.position).normalize()
      const td = -camera.position.z / _tmp.z
      mWorld.copy(camera.position).addScaledVector(_tmp, td)

      // ── Particle physics + line building ──────────────────────────
      let lineIdx = 0

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const ix=i*3, iy=i*3+1, iz=i*3+2

        // Mouse repulsion
        const mdx = pPos[ix] - mWorld.x
        const mdy = pPos[iy] - mWorld.y
        const mdz = pPos[iz] - mWorld.z
        const mdSq = mdx*mdx + mdy*mdy + mdz*mdz
        if (mdSq < REPEL_RADIUS*REPEL_RADIUS && mdSq > 0.001) {
          const md = Math.sqrt(mdSq)
          const f  = (1 - md/REPEL_RADIUS) * REPEL_STRENGTH
          pVel[ix] += (mdx/md)*f
          pVel[iy] += (mdy/md)*f * 0.9
          pVel[iz] += (mdz/md)*f * 0.25
        }

        // Spring toward home (gentle)
        pVel[ix] += (pHome[ix]-pPos[ix]) * 0.00018
        pVel[iy] += (pHome[iy]-pPos[iy]) * 0.00018
        pVel[iz] += (pHome[iz]-pPos[iz]) * 0.00018

        // Damping
        pVel[ix] *= 0.968; pVel[iy] *= 0.968; pVel[iz] *= 0.972

        // Integrate
        pPos[ix] += pVel[ix]; pPos[iy] += pVel[iy]; pPos[iz] += pVel[iz]

        // Build connection lines: only check particles j > i to avoid duplicates
        if (lineIdx < MAX_LINE_SEGMENTS) {
          for (let j = i+1; j < PARTICLE_COUNT && lineIdx < MAX_LINE_SEGMENTS; j++) {
            const jx=j*3, jy=j*3+1, jz=j*3+2
            const ldx = pPos[ix]-pPos[jx]
            const ldy = pPos[iy]-pPos[jy]
            const ldz = pPos[iz]-pPos[jz]
            if (ldx*ldx + ldy*ldy + ldz*ldz < LINE_DIST_SQ) {
              const b = lineIdx*6
              linePos[b]=pPos[ix]; linePos[b+1]=pPos[iy]; linePos[b+2]=pPos[iz]
              linePos[b+3]=pPos[jx]; linePos[b+4]=pPos[jy]; linePos[b+5]=pPos[jz]
              lineIdx++
            }
          }
        }
      }

      // Zero unused tail and upload
      linePos.fill(0, lineIdx*6)
      lineGeo.attributes.position.needsUpdate = true
      lineGeo.setDrawRange(0, lineIdx * 2)
      ptGeo.attributes.position.needsUpdate = true

      // ── Wireframe animation ────────────────────────────────────────
      sh1.rotation.x = t * 0.09
      sh1.rotation.y = t * 0.12
      sh1.scale.setScalar(1 + Math.sin(t * 0.55) * 0.045)   // breathing pulse

      sh2.rotation.x = -t * 0.055
      sh2.rotation.y = -t * 0.08
      sh2.rotation.z =  t * 0.035

      sh3.rotation.y =  t * 0.022
      sh3.rotation.x =  t * 0.016
      sh3.rotation.z = -t * 0.012

      // Mouse parallax on wireframe group (lerped)
      parallax.x += (mouse.ny * 0.25 - parallax.x) * 0.042
      parallax.y += (mouse.nx * 0.25 - parallax.y) * 0.042
      wfGroup.rotation.x = parallax.x
      wfGroup.rotation.y = parallax.y

      // ── Scroll-based fade ──────────────────────────────────────────
      const sf  = Math.min(scrollY / (window.innerHeight * 0.6), 1)
      const inv = 1 - sf
      sh1Mat.opacity  = 0.22  * inv
      sh2Mat.opacity  = 0.07  * inv
      sh3Mat.opacity  = 0.03  * inv
      ptMat.opacity   = 0.75  * inv
      lineMat.opacity = 0.10  * inv

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointerdown', onPointerDown)
      ;[sh1Geo, sh2Geo, sh3Geo, ptGeo, lineGeo].forEach(g => g.dispose())
      ;[sh1Mat, sh2Mat, sh3Mat, ptMat, lineMat].forEach(m => m.dispose())
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: 'none' }}
    />
  )
}
