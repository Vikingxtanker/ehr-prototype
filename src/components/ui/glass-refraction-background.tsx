'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface GlassRefractionBackgroundProps {
  className?: string
}

const BAR_COUNT = 18
const SWEEP_DURATION = 12
// Oversized square plane so the rotated bars always span the full screen
const PLANE_SIZE = 140 // vmax
const BAR_WIDTH = PLANE_SIZE / BAR_COUNT
// Light band geometry in the rotated plane
const LIGHT_WIDTH = 18 // vmax
const LIGHT_X_START = -28 // vmax, band left edge off the plane's left side
const LIGHT_X_END = PLANE_SIZE + 6 // vmax
const LIGHT_TRAVEL = LIGHT_X_END - LIGHT_X_START

export function GlassRefractionBackground({
  className,
}: GlassRefractionBackgroundProps) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden bg-[#120909] ${className ?? ''}`}
      aria-hidden="true"
    >
      {/* Slowly shifting warm base gradient */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(160deg, #120909 0%, #1d1010 35%, #2b1718 60%, #120909 100%)',
          backgroundSize: '200% 200%',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Drifting ambient light sheets */}
      <motion.div
        className="absolute"
        style={{
          width: '70vw',
          height: '160vh',
          left: '-15vw',
          top: '-30vh',
          transform: 'skewX(-18deg)',
          background:
            'linear-gradient(100deg, transparent 0%, rgba(76, 23, 17, 0.35) 40%, rgba(135, 86, 91, 0.14) 65%, transparent 100%)',
          filter: 'blur(90px)',
        }}
        animate={{
          x: ['0vw', '12vw', '0vw'],
          opacity: [0.55, 0.95, 0.55],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute"
        style={{
          width: '60vw',
          height: '160vh',
          right: '-10vw',
          top: '-30vh',
          transform: 'skewX(15deg)',
          background:
            'linear-gradient(80deg, transparent 0%, rgba(106, 47, 51, 0.3) 45%, rgba(199, 157, 161, 0.1) 70%, transparent 100%)',
          filter: 'blur(100px)',
        }}
        animate={{
          x: ['0vw', '-10vw', '0vw'],
          opacity: [0.5, 0.9, 0.5],
        }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Diagonal refraction plane — rotated 20° clockwise so the sweep
          travels from the top-left corner to the bottom-right corner */}
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          width: `${PLANE_SIZE}vmax`,
          height: `${PLANE_SIZE}vmax`,
          transform: 'translate(-50%, -50%) rotate(20deg)',
        }}
      >
        {/* Moving light that reveals the bars */}
        <motion.div
          className="absolute top-[-20%] h-[140%]"
          style={{
            left: 0,
            width: `${LIGHT_WIDTH}vmax`,
            transform: 'skewX(-16deg)',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(199, 157, 161, 0.1) 45%, rgba(233, 210, 212, 0.16) 50%, rgba(199, 157, 161, 0.1) 55%, transparent 100%)',
            filter: 'blur(36px)',
            mixBlendMode: 'screen',
          }}
          animate={{
            x: [`${LIGHT_X_START}vmax`, `${LIGHT_X_END}vmax`],
          }}
          transition={{
            duration: SWEEP_DURATION,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        {/* Refraction bars — invisible until the light passes over them */}
        <div
          className="pointer-events-none absolute inset-0 flex flex-row items-center"
          style={{
            width: '100%',
            height: '100%',
          }}
        >
        {Array.from({ length: BAR_COUNT }).map((_, index) => {
          // Fraction of the sweep cycle at which the light band's center
          // crosses this bar
          const peak =
            ((index + 0.5) * BAR_WIDTH - LIGHT_X_START) / LIGHT_TRAVEL
          const spread = 0.18
          const start = Math.max(0, peak - spread)
          const end = Math.min(1, peak + spread)

          return (
            <motion.div
              key={index}
              className="h-full flex-shrink-0"
              style={{
                width: `calc(${PLANE_SIZE}vmax / ${BAR_COUNT} + 1px)`,
                backgroundImage:
                  'linear-gradient(90deg, rgba(106, 47, 51, 0.45) 0%, rgba(135, 86, 91, 0.6) 35%, rgba(199, 157, 161, 0.78) 70%, rgba(233, 210, 212, 0.95) 100%)',
                backgroundSize: `${PLANE_SIZE}vmax 100%`,
                backgroundPosition: `calc(${index} * ${BAR_WIDTH}vmax * -1) 0`,
                backgroundRepeat: 'no-repeat',
                mixBlendMode: 'screen',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.3, 0] }}
              transition={{
                duration: SWEEP_DURATION,
                times: [start, peak, end],
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )
        })}
        </div>
      </div>
    </div>
  )
}

export default GlassRefractionBackground
