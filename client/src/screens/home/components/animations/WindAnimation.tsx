import { useEffect, useRef } from 'react'

export function WindAnimation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    handleResize()
    window.addEventListener('resize', handleResize)

    const particleCount = 70
    const particles: {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      opacity: number
      type: 'dust' | 'leaf'
    }[] = []

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 4 + 2,
        speedX: Math.random() * 8 + 6,
        speedY: Math.random() * 2 - 1,
        opacity: Math.random() * 0.5 + 0.3,
        type: Math.random() > 0.3 ? 'dust' : 'leaf'
      })
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < particleCount; i++) {
        const p = particles[i]
        ctx.fillStyle = p.type === 'leaf'
          ? `rgba(180, 140, 80, ${p.opacity})`
          : `rgba(220, 210, 190, ${p.opacity})`

        ctx.beginPath()
        if (p.type === 'leaf') {
          ctx.ellipse(p.x, p.y, p.size * 1.5, p.size * 0.8, Math.PI / 4, 0, Math.PI * 2)
        } else {
          ctx.arc(p.x, p.y, p.size * 0.6, 0, Math.PI * 2)
        }
        ctx.fill()

        p.x += p.speedX
        p.y += p.speedY

        if (p.x > canvas.width) {
          p.x = -10
          p.y = Math.random() * canvas.height
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div className="wind-container">
      <canvas ref={canvasRef} className="weather-canvas" />
      {/* Swaying Tree silhouettes */}
      <div className="swaying-trees">
        <svg className="tree tree-1" viewBox="0 0 100 150">
          <path d="M50 10 L80 70 L65 70 L90 120 L10 120 L35 70 L20 70 Z" fill="rgba(30, 41, 59, 0.4)" />
          <rect x="45" y="120" width="10" height="30" fill="rgba(30, 41, 59, 0.6)" />
        </svg>
        <svg className="tree tree-2" viewBox="0 0 100 150">
          <path d="M50 15 L75 65 L60 65 L85 110 L15 110 L40 65 L25 65 Z" fill="rgba(15, 23, 42, 0.5)" />
          <rect x="45" y="110" width="10" height="40" fill="rgba(15, 23, 42, 0.7)" />
        </svg>
      </div>
    </div>
  )
}
