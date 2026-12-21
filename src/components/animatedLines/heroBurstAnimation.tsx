"use client"

import React, { useEffect, useState } from "react"

/** Cubic-bezier easing solver for [x1, y1, x2, y2] matching Lottie Trim Paths. */
function cubicBezierY(t: number, x1 = 0.333, y1 = 0, x2 = 0.667, y2 = 1): number {
  const clamped = Math.max(0, Math.min(1, t))
  // Solve x(u) = clamped with Newton-Raphson, then evaluate y(u)
  let u = clamped
  for (let i = 0; i < 6; i++) {
    const inv = 1 - u
    const x = 3 * inv * inv * u * x1 + 3 * inv * u * u * x2 + u * u * u
    const dx =
      3 * inv * inv * x1 +
      6 * inv * u * (x2 - x1) +
      3 * u * u * (1 - x2)
    if (Math.abs(dx) < 1e-6) break
    u = Math.max(0, Math.min(1, u - (x - clamped) / dx))
  }
  const inv = 1 - u
  return 3 * inv * inv * u * y1 + 3 * inv * u * u * y2 + u * u * u
}

function progressBetween(frame: number, startFrame: number, endFrame: number, ease = true): number {
  if (frame <= startFrame) return 0
  if (frame >= endFrame) return 1
  const linear = (frame - startFrame) / (endFrame - startFrame)
  return ease ? cubicBezierY(linear) : linear
}

function TrimPath({
  d,
  start,
  end,
}: {
  d: string
  start: number
  end: number
}) {
  const visible = end - start
  if (visible <= 0.1) return null
  return (
    <path
      d={d}
      pathLength={100}
      strokeDasharray={`${visible} 110`}
      strokeDashoffset={-start}
    />
  )
}

function StarMorph({
  d,
  cx,
  cy,
  scale,
}: {
  d: string
  cx: number
  cy: number
  scale: number
}) {
  if (scale <= 0.02) return null
  return (
    <path
      d={d}
      style={{
        transform: `scale(${scale})`,
        transformOrigin: `${cx}px ${cy}px`,
      }}
    />
  )
}

const LAYER6_CURVES = [
  "M 118.551 156.236 C 119.174 151.728, 115.363 147.493, 110.968 146.310 C 106.574 145.128, 101.880 146.338, 97.698 148.134 C 93.516 149.930, 89.574 152.316, 85.222 153.649 C 80.871 154.983, 75.845 155.124, 72.058 152.601 C 67.958 149.871, 66.058 144.576, 61.824 142.059 C 57.723 139.620, 52.383 140.435, 48.114 142.567 C 43.846 144.698, 40.276 147.980, 36.321 150.650 C 32.366 153.319, 27.673 155.438, 22.952 154.751 C 18.230 154.063, 13.852 149.627, 14.712 144.934",
  "M 119.032 176.074 C 111.085 174.158, 102.835 178.247, 96.706 183.657 C 90.576 189.066, 85.746 195.848, 79.432 201.040 C 73.118 206.233, 64.470 209.756, 56.766 207.021 C 53.251 205.774, 50.053 203.015, 49.285 199.366 C 48.517 195.717, 50.951 191.412, 54.660 191.024 C 58.308 190.642, 61.481 194.028, 62.210 197.623 C 62.938 201.217, 61.872 204.906, 60.818 208.419 C 59.741 212.006, 58.623 215.676, 56.385 218.680 C 54.147 221.684, 50.526 223.939, 46.805 223.508",
  "M 123.014 135.917 C 116.004 126.259, 104.329 120.158, 92.398 119.917",
  "M 132.452 121.205 C 133.504 107.745, 127.558 93.928, 117.060 85.440 C 108.925 78.863, 98.583 75.529, 90.270 69.179 C 81.956 62.829, 75.819 51.171, 80.835 41.990 C 84.651 35.007, 93.142 32.383, 100.660 29.774 C 108.178 27.164, 116.469 22.820, 117.958 15.003",
  "M 154.534 127.917 C 150.306 123.714, 149.614 116.826, 151.686 111.236 C 153.757 105.646, 158.149 101.205, 162.960 97.685 C 165.940 95.505, 169.234 93.568, 172.885 93.017 C 176.536 92.466, 180.612 93.547, 182.855 96.480 C 185.099 99.412, 184.758 104.268, 181.650 106.261 C 179.388 107.712, 176.305 107.359, 174.006 105.967 C 171.707 104.575, 170.070 102.314, 168.743 99.976 C 163.245 90.290, 162.210 78.185, 165.984 67.706 C 169.757 57.227, 178.273 48.560, 188.684 44.603",
]

const LAYER2_TICKS = [
  "M 104.199 139.929 C 104.561 139.981, 104.923 140.035, 105.285 140.087",
  "M 100.969 137.142 C 100.642 136.361, 100.316 135.580, 99.989 134.798",
  "M 100.619 141.672 C 99.502 142.010, 98.489 142.685, 97.749 143.588",
]

const LAYER1_TICKS = [
  "M 105.810 109.270 L 101.068 109.270",
  "M 110.272 112.490 C 110.697 113.497, 109.747 115.779, 109.703 117.742",
  "M 114.481 111.438 L 117.597 111.438",
  "M 114.393 103.936 L 116.853 99.612",
  "M 106.850 103.925 C 106.138 102.879, 105.426 101.832, 104.714 100.785",
]

const STAR1_PATH =
  "M 95.606 138.203 C 100.272 138.631, 102.272 136.631, 104.357 132.381 C 104.272 135.631, 105.271 137.631, 109.794 139.080 C 104.271 139.631, 102.272 141.631, 100.891 145.987 C 101.272 141.631, 100.272 138.631, 95.606 138.203 Z"
const STAR2_PATH =
  "M 114.033 105.334 C 114.353 107.724, 114.271 113.632, 107.271 115.632 C 110.271 115.632, 114.271 117.632, 115.460 124.022 C 115.271 115.632, 121.429 114.978, 122.889 114.734 C 118.272 114.632, 116.271 111.632, 114.033 105.334 Z"
const STAR3_PATH =
  "M 94.771 118.131 C 94.771 121.131, 92.200 122.730, 90.204 123.306 C 92.425 122.857, 94.872 124.149, 95.762 126.233 C 95.825 125.233, 96.771 122.131, 99.322 122.037 C 96.771 122.131, 94.858 119.508, 94.771 118.131 Z"

const FPS = 29.97
const TOTAL_FRAMES = 47

/**
 * Exact 1:1 recreation of Canvas's one-shot Hero Lottie (xCH7VrohZIpINXXnnSIpOm6wtE.json):
 * 204x242 viewBox, 29.97fps, frames 0..47 (~1.57s), desktop/tablet only, unmounts when done.
 */
function HeroBurstAnimation({ className = "" }: { className?: string }) {
  const [frame, setFrame] = useState(0)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFinished(true)
      return
    }

    let rafId = 0
    const startTime = performance.now()

    function tick(now: number) {
      const elapsedSec = (now - startTime) / 1000
      const currentFrame = elapsedSec * FPS
      if (currentFrame >= TOTAL_FRAMES) {
        setFinished(true)
        return
      }
      setFrame(currentFrame)
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  if (finished) return null

  const l6End = progressBetween(frame, 0, 14) * 100
  const l6Start = progressBetween(frame, 9, 23) * 100

  const star1Scale =
    frame < 19 || frame > 35
      ? 0
      : frame <= 27
      ? progressBetween(frame, 19, 27)
      : 1 - progressBetween(frame, 27, 35)

  const star2Scale =
    frame < 22 || frame > 38
      ? 0
      : frame <= 30
      ? progressBetween(frame, 22, 30)
      : 1 - progressBetween(frame, 30, 38)

  const star3Scale =
    frame < 25 || frame > 41
      ? 0
      : frame <= 33
      ? progressBetween(frame, 25, 33)
      : 1 - progressBetween(frame, 33, 41)

  const l2End = progressBetween(frame, 34, 40) * 100
  const l2Start = progressBetween(frame, 36, 42) * 100

  const l1End = progressBetween(frame, 38, 44) * 100
  const l1Start = progressBetween(frame, 40, 46) * 100

  return (
    <div
      className={`hidden md:block w-[204px] h-[242px] pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 204 242"
        width="204"
        height="242"
        fill="none"
      >
        <g
          stroke="#474747"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Layer 6: 5 swirling curves + loops */}
          {frame <= 24 &&
            LAYER6_CURVES.map((d, idx) => (
              <TrimPath key={idx} d={d} start={l6Start} end={l6End} />
            ))}

          {/* Layers 5, 4, 3: 3 concave 4-point sparkles */}
          <StarMorph d={STAR1_PATH} cx={102.7} cy={139.18} scale={star1Scale} />
          <StarMorph d={STAR2_PATH} cx={115.08} cy={114.68} scale={star2Scale} />
          <StarMorph d={STAR3_PATH} cx={94.76} cy={122.18} scale={star3Scale} />

          {/* Layer 2: 3 inner burst ticks */}
          {frame >= 34 &&
            frame <= 43 &&
            LAYER2_TICKS.map((d, idx) => (
              <TrimPath key={idx} d={d} start={l2Start} end={l2End} />
            ))}

          {/* Layer 1: 5 outer burst ticks */}
          {frame >= 38 &&
            frame <= 47 &&
            LAYER1_TICKS.map((d, idx) => (
              <TrimPath key={idx} d={d} start={l1Start} end={l1End} />
            ))}
        </g>
      </svg>
    </div>
  )
}

export default HeroBurstAnimation
