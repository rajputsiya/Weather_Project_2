import { useEffect, useRef } from 'react'

export function SnowAnimation() {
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

    const particleCount = 180
    const particles: {
      x: number
      y: number
      radius: number
      speed: number
      drift: number
      opacity: number
      step: number
    }[] = []

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 3.5 + 1.5,
        speed: Math.random() * 2 + 1,
        drift: Math.random() * 0.8 + 0.3,
        opacity: Math.random() * 0.4 + 0.6,
        step: Math.random() * Math.PI * 2
      })
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < particleCount; i++) {
        const p = particles[i]
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`
        ctx.shadowBlur = 6
        ctx.shadowColor = 'rgba(255, 255, 255, 0.8)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()

        p.step += 0.02
        p.y += p.speed
        p.x += Math.sin(p.step) * p.drift

        if (p.y > canvas.height) {
          p.y = -p.radius
          p.x = Math.random() * canvas.width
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

  return <canvas ref={canvasRef} className="weather-canvas" />
}
