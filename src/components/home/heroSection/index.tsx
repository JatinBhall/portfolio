"use client"

import FloatingCard from '@/components/floatingCards';
import { useEffect, useRef, useState } from 'react'

type Position = {
  top: number
  left: number
}
function HeroSection() {

  const ref = useRef<HTMLDivElement | null>(null)
  const [position, setPosition] = useState<Position>({
    top: 0,
    left: 0,
  })

  useEffect(() => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    console.log(ref.current.getBoundingClientRect().width);
    console.log(ref.current.getBoundingClientRect().height);

    setPosition({
      top: rect.height + 40,
      left: rect.width - 50
    })

  }, []);

  return (
    <div id='home' className='max-width h-screen flex flex-col justify-center items-center'>
      <div className='text-[52px] font-solway font-bold leading-[62.4px] text-primaryText'>Hi, I&apos;m Jatin</div>
      <div ref={ref} className='relative text-2xl text-gray font-bold'>A React & Next.js Developer
        <FloatingCard
          top={position.top}
          left={position.left}
          bgColor='rgb(184, 255, 198)'
        >
          <p className='text'>Available for hiring</p>
        </FloatingCard>
      </div>
    </div>
  )
}

export default HeroSection