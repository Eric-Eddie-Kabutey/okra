'use client'

import { useRef } from 'react'

import Image from 'next/image'

import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'

// --- Reusable Bubble Component ---
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const MotionBubble = ({
    className,
    yRange = [0, 0],
}: {
    className?: string
    yRange?: [number, number]
}) => {
    const { scrollYProgress } = useScroll()
    const y = useTransform(scrollYProgress, [0, 1], yRange)

    return (
        <motion.div className={`absolute ${className}`} style={{ y }}>
            <div className='relative w-full h-full'>
                <span className='absolute inset-0 bg-green-300 rounded-full opacity-30 animate-pulse'></span>
                <div className='w-full h-full bg-green-400 rounded-full opacity-20'></div>
            </div>
        </motion.div>
    )
}

// --- Inner Pages Hero Section Component ---
type HeroProps = {   
    title: React.ReactNode
    description: string
    buttonText: string
    mainImageUrl: string
    phoneImageUrl?: string;    
}

export function Hero({    
    title,
    description,
    buttonText,
    mainImageUrl,
    phoneImageUrl,    
}: HeroProps) {
     const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Create parallax effects for different elements
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 50]);

    return (
        <section
            ref={heroRef}
            className='relative overflow-hidden'>
            <div className='container max-w-5xl mx-auto px-4 md:px-10 lg:px-12 pt-16 md:pt-40 md:pb-40'>
                {/* 1. Main Content Section  */}
                <div className='flex flex-col lg:flex-row items-start  gap-12 lg:gap-10 pt-34 md:pt-14'>

                    {/* 🔹 Text Area */}
                    <div className='lg:w-1/2 text-start lg:text-left flex flex-col justify-center gap-6 md:gap-4 lg:gap-8 lg:max-w-[480px]'>
                        {/* icon and tagline for hero */}
                        <div className='flex flex-col gap-4 lg:w-full '>                            
                            <h1 className='text-3xl md:text-5xl font-bold text-okra-gray lg:text-gray-800 leading-15'>
                                {title}
                            </h1>
                            <p className='text-lg md:text-lg text-gray-600 leading-normal-custom tracking-tight-custom'>
                                {description}
                            </p>
                            <div className='mb-8'>
                                <Button
                                    size='lg'
                                    className='bg-green-500 hover:bg-green-600 text-white h-12 px-8 text-base'>
                                    {buttonText}
                                </Button>
                            </div>                        
                        </div>

                    </div>

                    {/* 🔹 Image Area (Hidden on mobile/tablet) */}
                    <div className='hidden lg:block lg:w-3/4 absolute w-full max-w-[930px] top-30 xl:top-35 left-[53%]'>
                            <Image
                                src={mainImageUrl}
                                alt='Financial data overview'
                                width={630}
                                height={100}
                                className='rounded-lg '
                                priority
                            />
                        <div className=''>
                            {/* Main showcase image */}
                            <motion.div
                                          className="absolute top-1/2 -translate-y-1/2 left-[-35px] bottom-12 w-1/3"
                                          style={{ y: phoneY }} // Apply parallax
                                        >
                                          <Image
                                            src={phoneImageUrl ?? "/default-phone.png"}
                                            alt={phoneImageUrl ? "Mobile app interface" : ""}
                                            width={230}
                                            height={100}
                                            className="rounded-2xl"
                                          />
                                        </motion.div>

                            {/* Parallax Bubbles */}
                            <MotionBubble
                                className='w-22 h-22 bottom-8 right-1/4'
                                yRange={[0, -10]}
                            />
                            <MotionBubble
                                className='w-10 h-10 top-45 left-1/4'
                                yRange={[0, -10]}
                            />

                            <MotionBubble
                                className='w-20 h-20 top-8 left-1/4'
                                yRange={[0, 60]}
                            />
                        </div>
                    </div>
                </div>				
            </div>
        </section>
    )
}
