'use client'

import { useState, useRef, useCallback } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface GalleryImage {
  url: string
  alt: string
}

interface ProductGalleryProps {
  images: GalleryImage[]
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 })
  const [isZooming, setIsZooming] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollToIndex = useCallback((index: number) => {
    setActiveIndex(index)
    if (scrollRef.current) {
      const container = scrollRef.current
      const slideWidth = container.clientWidth
      container.scrollTo({ left: slideWidth * index, behavior: 'smooth' })
    }
  }, [])

  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return
    const container = scrollRef.current
    const newIndex = Math.round(container.scrollLeft / container.clientWidth)
    if (newIndex !== activeIndex && newIndex >= 0 && newIndex < images.length) {
      setActiveIndex(newIndex)
    }
  }, [activeIndex, images.length])

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      setZoomOrigin({ x, y })
    },
    []
  )

  if (images.length === 0) {
    return (
      <div className="aspect-square bg-green-50 rounded-[--radius-xl] flex items-center justify-center">
        <svg
          className="w-20 h-20 text-green-200"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>
    )
  }

  return (
    <div className="w-full">
      {/* Main Carousel */}
      <div
        className="relative overflow-hidden rounded-[--radius-xl] bg-cream-dark group"
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => setIsZooming(false)}
        onMouseMove={handleMouseMove}
      >
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {images.map((image, index) => (
            <div
              key={index}
              className="relative aspect-square w-full flex-none snap-center overflow-hidden"
              style={{ touchAction: 'pinch-zoom' }}
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={index === 0}
                className={cn(
                  'object-cover transition-transform duration-300',
                  isZooming && index === activeIndex && 'lg:scale-[2]'
                )}
                style={
                  isZooming && index === activeIndex
                    ? { transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%` }
                    : undefined
                }
              />
            </div>
          ))}
        </div>

        {/* Navigation arrows (desktop) */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}
              className={cn(
                'hidden lg:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 items-center justify-center shadow-md hover:bg-white transition-all duration-200',
                activeIndex === 0 && 'opacity-30 pointer-events-none'
              )}
              aria-label="Imagem anterior"
            >
              <svg className="w-5 h-5 text-green-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(Math.min(images.length - 1, activeIndex + 1))}
              className={cn(
                'hidden lg:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 items-center justify-center shadow-md hover:bg-white transition-all duration-200',
                activeIndex === images.length - 1 && 'opacity-30 pointer-events-none'
              )}
              aria-label="Imagem seguinte"
            >
              <svg className="w-5 h-5 text-green-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Thumbnail Strip + Dots */}
      {images.length > 1 && (
        <div className="mt-3">
          {/* Thumbnails (desktop) */}
          <div className="hidden lg:flex gap-2">
            {images.map((image, index) => (
              <button
                key={index}
                type="button"
                onClick={() => scrollToIndex(index)}
                className={cn(
                  'relative w-16 h-16 rounded-[--radius-sm] overflow-hidden border-2 transition-all duration-200 shrink-0',
                  activeIndex === index
                    ? 'border-green-600 shadow-md'
                    : 'border-transparent opacity-60 hover:opacity-100'
                )}
                aria-label={`Ver imagem ${index + 1}`}
              >
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>

          {/* Dot indicators (mobile) */}
          <div className="flex lg:hidden items-center justify-center gap-2 pt-1">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => scrollToIndex(index)}
                className={cn(
                  'w-2 h-2 rounded-full transition-all duration-200',
                  activeIndex === index
                    ? 'bg-green-600 w-5'
                    : 'bg-green-200'
                )}
                aria-label={`Ir para imagem ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
