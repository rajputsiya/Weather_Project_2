import { useEffect, useRef } from 'react'

interface RainAnimationProps {
  intensity?: 'light' | 'heavy'
}

export function RainAnimation({ intensity = 'heavy' }: RainAnimationProps) {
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

    const particleCount = intensity === 'light' ? 140 : 320
    const particles: { x: number; y: number; length: number; speed: number; opacity: number }[] = []

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * (canvas.width + 200) - 100,
        y: Math.random() * canvas.height,
        length: Math.random() * 22 + 14,
        speed: Math.random() * 14 + 16,
        opacity: Math.random() * 0.5 + 0.45
      })
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.lineWidth = 2.0
      ctx.lineCap = 'round'

      for (let i = 0; i < particleCount; i++) {
        const p = particles[i]
        ctx.strokeStyle = `rgba(215, 240, 255, ${p.opacity})`
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(p.x - p.length * 0.25, p.y + p.length)
        ctx.stroke()

        p.y += p.speed
        p.x -= p.speed * 0.25

        if (p.y > canvas.height) {
          p.y = -p.length
          p.x = Math.random() * (canvas.width + 200) - 100
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [intensity])

  return <canvas ref={canvasRef} className="weather-canvas" />
}
