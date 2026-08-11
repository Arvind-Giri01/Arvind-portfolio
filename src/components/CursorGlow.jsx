import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const dotRef = useRef(null)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!isFinePointer) return

    const el = dotRef.current
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let raf

    const move = (e) => {
      x = e.clientX
      y = e.clientY
    }

    const render = () => {
      if (el) el.style.transform = `translate3d(${x - 150}px, ${y - 150}px, 0)`
      raf = requestAnimationFrame(render)
    }

    window.addEventListener('mousemove', move)
    render()

    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[300px] w-[300px] rounded-full opacity-40 mix-blend-screen md:block"
      style={{
        background: 'radial-gradient(circle, rgba(56,189,248,0.35) 0%, rgba(139,92,246,0.15) 45%, transparent 70%)',
        willChange: 'transform',
      }}
    />
  )
}
