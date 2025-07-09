'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { cn } from '@/lib/utils'
import { CustomerStoryType } from '@/types/customer-stroy'

type CustomerStorySectionProps = {
	tagline: string
	title: string
	stories: CustomerStoryType[]
}

// --- 2. Helper Icon Components for Arrows ---

const PrevIcon = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		className='h-6 w-6'
		fill='none'
		viewBox='0 0 24 24'
		stroke='currentColor'>
		<path
			strokeLinecap='round'
			strokeLinejoin='round'
			strokeWidth={2}
			d='M15 19l-7-7 7-7'
		/>
	</svg>
)

const NextIcon = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		className='h-6 w-6'
		fill='none'
		viewBox='0 0 24 24'
		stroke='currentColor'>
		<path
			strokeLinecap='round'
			strokeLinejoin='round'
			strokeWidth={2}
			d='M9 5l7 7-7 7'
		/>
	</svg>
)

// --- 3. Main Reusable Customer Story Component ---

export const CustomerStory = ({
	tagline,
	title,
	stories,
}: CustomerStorySectionProps) => {
	// Setup Embla Carousel with the Autoplay plugin
	const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
		Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true }),
	])
	const [selectedIndex, setSelectedIndex] = useState(0)

	const scrollPrev = useCallback(
		() => emblaApi && emblaApi.scrollPrev(),
		[emblaApi]
	)
	const scrollNext = useCallback(
		() => emblaApi && emblaApi.scrollNext(),
		[emblaApi]
	)
	const scrollTo = useCallback(
		(index: number) => emblaApi && emblaApi.scrollTo(index),
		[emblaApi]
	)

	useEffect(() => {
		if (!emblaApi) return
		const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
		emblaApi.on('select', onSelect)
		return () => {
			emblaApi.off('select', onSelect)
		}
	}, [emblaApi])

	return (
		<section className='bg-slate-50 py-16 sm:py-24'>
			<div className='container mx-auto max-w-5xl px-4'>
				{/* Header Section */}
				<div className='text-start mb-12'>
					<p className='text-sm font-bold uppercase tracking-wider text-emerald-600 mb-2'>
						<span className='bg-emerald-100/60 px-2 py-1 rounded'>
							{tagline}
						</span>
					</p>
					<h2 className='text-3xl md:text-4xl font-extrabold text-slate-800 max-w-[744px]'>
						{title}
					</h2>
				</div>

				{/* Carousel Section */}
				<div className='relative'>
					<div className='overflow-hidden' ref={emblaRef}>
						<div className='flex'>
							{stories.map((story) => (
								<div key={story.id} className='flex-[0_0_100%] min-w-0 px-2'>
									<div className='bg-white p-8 rounded-xl shadow-lg flex flex-col md:flex-row items-center gap-8'>
										<div className='flex-shrink-0 w-32 h-32 md:w-48 md:h-48'>
											<Image
												src={story.imageUrl}
												alt={`Photo of ${story.name}`}
												width={200}
												height={200}
												className='rounded-lg object-cover w-full h-full bg-gray-100'
											/>
										</div>
										<div className='text-center md:text-left'>
											<blockquote className='text-lg md:text-xl text-slate-600 italic leading-relaxed'>
												<blockquote className='border-l-4 border-gray-400 pl-4 italic text-gray-600'>
													{story.message}
												</blockquote>
											</blockquote>
											<div className='mt-4'>
												<p className='font-bold text-slate-800'>{story.name}</p>
												<p className='text-sm text-slate-500'>
													{story.role} • {story.company}
												</p>
											</div>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Carousel Arrows */}
					<button
						onClick={scrollPrev}
						className='hidden md:block absolute top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-100 transition-colors'>
						<PrevIcon />
					</button>
					<button
						onClick={scrollNext}
						className='hidden md:block absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-100 transition-colors'>
						<NextIcon />
					</button>
				</div>

				{/* Dot Indicators */}
				<div className='flex justify-center gap-3 mt-8'>
					{stories.map((_, index) => (
						<button
							key={index}
							onClick={() => scrollTo(index)}
							className={cn(
								'h-2 rounded-full bg-gray-300 transition-all duration-300',
								selectedIndex === index
									? 'w-6 bg-slate-800'
									: 'w-2 hover:bg-gray-400'
							)}
						/>
					))}
				</div>
			</div>
		</section>
	)
}

// --- 4. Demo Implementation ---
