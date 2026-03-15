'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ScrollAnimateProps {
  children: ReactNode
  className?: string
  animation?: 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale'
  delay?: number
  duration?: number
  threshold?: number
  once?: boolean
}

export function ScrollAnimate({
  children,
  className,
  animation = 'fade-up',
  delay = 0,
  duration = 600,
  threshold = 0.15,
  once = true,
}: ScrollAnimateProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReducedMotion) {
      el.classList.add('scroll-visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Apply delay via setTimeout for stagger support
          if (delay > 0) {
            setTimeout(() => {
              el.classList.add('scroll-visible')
            }, delay)
          } else {
            el.classList.add('scroll-visible')
          }
          if (once) observer.unobserve(el)
        } else if (!once) {
          el.classList.remove('scroll-visible')
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay, threshold, once])

  const animationClass = {
    'fade-up': 'scroll-fade-up',
    'fade-in': 'scroll-fade-in',
    'slide-left': 'scroll-slide-left',
    'slide-right': 'scroll-slide-right',
    scale: 'scroll-scale',
  }[animation]

  return (
    <div
      ref={ref}
      className={cn(animationClass, className)}
      style={
        {
          '--scroll-duration': `${duration}ms`,
          '--scroll-delay': `${delay}ms`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  )
}
