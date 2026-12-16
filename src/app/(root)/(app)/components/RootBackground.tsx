'use client'

import Image from 'next/image'
import React, { memo, useEffect, useRef, useState } from 'react'
import { FiVolume1, FiVolume2, FiVolumeX } from 'react-icons/fi'

import background from '@/assets/background.webp'
import { useRootBackground } from '@/contexts/RootBackgroundContext'

import AudioDistortionBackground from './AudioDistortionBackground'

const RootBackground: React.FC = () => {
  const { effectIndex, isVideoPlayed, toggle, volume, setVolume } = useRootBackground()
  const [panelOpen, setPanelOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const closeTimerRef = useRef<number | null>(null)

  const cancelClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  // Close the volume panel on a click outside it or on Escape.
  useEffect(() => {
    if (!panelOpen) return
    const onPointerDown = (e: PointerEvent) => {
      if (e.target instanceof Node && wrapperRef.current?.contains(e.target)) return
      setPanelOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanelOpen(false)
    }
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [panelOpen])

  useEffect(() => cancelClose, [])

  const showPanel = panelOpen && isVideoPlayed
  const VolumeIcon = volume === 0 ? FiVolumeX : volume < 0.5 ? FiVolume1 : FiVolume2

  return (
    <>
      <div
        ref={wrapperRef}
        data-bg-audio-toggle
        className="fixed right-0 top-0 z-120 mr-2 mt-2 flex flex-col items-end md:mr-3 md:mt-3 lg:mr-8"
        onMouseEnter={() => {
          cancelClose()
          if (isVideoPlayed) setPanelOpen(true)
        }}
        onMouseLeave={() => {
          cancelClose()
          closeTimerRef.current = window.setTimeout(() => setPanelOpen(false), 400)
        }}
      >
        <button
          aria-label={isVideoPlayed ? 'Turn sound off' : 'Turn sound on'}
          aria-pressed={isVideoPlayed}
          aria-expanded={showPanel}
          aria-controls="bg-audio-volume"
          type="button"
          className="cursor-target group"
          onClick={() => {
            setPanelOpen(!isVideoPlayed)
            toggle()
          }}
        >
          <span className="relative flex items-center gap-2 rounded-full border border-white/15 bg-black/40 py-1.5 pl-3 pr-3.5 text-white backdrop-blur-md transition-colors duration-300 group-hover:border-white/40 group-hover:bg-black/60">
            {!isVideoPlayed && <span aria-hidden className="animate-attention-ring absolute inset-0 rounded-full border border-white/50" />}
            {isVideoPlayed ? (
              <span aria-hidden className="flex h-3.5 items-end gap-[2px]">
                {[0, 0.2, 0.4, 0.1].map((delay) => (
                  <span
                    key={delay}
                    className="animate-eq-bar block h-full w-[3px] origin-bottom rounded-full bg-white"
                    style={{ animationDelay: `${delay}s` }}
                  />
                ))}
              </span>
            ) : (
              <FiVolumeX aria-hidden size={15} className="animate-attention-icon" />
            )}
            <span className="text-[10px] font-bold uppercase leading-none tracking-[0.18em]">
              {isVideoPlayed ? 'Sound on' : 'Sound off'}
            </span>
          </span>
        </button>

        <div
          id="bg-audio-volume"
          className={`mt-2 flex items-center gap-2.5 rounded-full border border-white/15 bg-black/60 py-2 pl-3 pr-3.5 text-white backdrop-blur-md transition-all duration-200 ${
            showPanel ? 'translate-y-0 opacity-100' : 'pointer-events-none invisible -translate-y-1 opacity-0'
          }`}
        >
          <button
            type="button"
            aria-label={volume === 0 ? 'Unmute' : 'Mute'}
            className="cursor-target opacity-80 transition-opacity hover:opacity-100"
            onClick={() => setVolume(volume === 0 ? 1 : 0)}
          >
            <VolumeIcon aria-hidden size={14} />
          </button>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(volume * 100)}
            aria-label="Volume"
            className="cursor-target h-1 w-24 cursor-pointer accent-white"
            onChange={(e) => setVolume(Number(e.target.value) / 100)}
          />
          <span className="w-7 text-right text-[10px] font-bold tabular-nums leading-none">{Math.round(volume * 100)}</span>
        </div>
      </div>
      <div aria-hidden="true" className="fixed left-0 top-0 h-full w-full overflow-hidden bg-white dark:bg-black">
        <Image src={background} alt="" className={'block h-full w-full object-cover'} />
        <AudioDistortionBackground effectIndex={effectIndex} volume={volume} imageSrc={background.src} />
      </div>
    </>
  )
}

export default memo(RootBackground)
