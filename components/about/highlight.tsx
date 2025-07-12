'use client' // This component uses hooks, so it must be a client component

import React, { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { EmblaOptionsType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'
import { cn } from '@/lib/utils'

// --- 1. Type Definitions (as per prompt) ---

export type PressItem = {
	id: number
	imageUrl: string
	bgColor?: string // Optional background color for the image container
	title: string
	description?: string // Optional description
	articleUrl?: string // Optional description
}

type RecentPressProps = {
	tagline?: string
	heading?: string
	description?: string
	sectionTitle?: string
	decorated?: boolean | false
	items: PressItem[]
}

// --- 2. Reusable Helper Components ---

// Animated "Read the article" link
export const AnimatedArticleLink = ({ href }: { href: string }) => (
	<a
		href={href}
		target='_blank'
		rel='noopener noreferrer'
		className='group inline-flex items-center gap-1 font-semibold text-emerald-600 transition text-sm'>
		<span className='relative'>
			Read the article
			{/* The underline effect */}
			<span className='absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-emerald-600 transition-transform duration-300 ease-in-out group-hover:scale-x-100' />
		</span>
		<span className='transition-transform duration-300 group-hover:translate-x-1'>
			→
		</span>
	</a>
)

// Carousel arrow icons
const PrevIcon = () => <path d='M15 18l-6-6 6-6' />
const NextIcon = () => <path d='M9 18l6-6-6-6' />

// --- 3. Main "Recent Press Highlights" Component ---

export const RecentPressSection = ({
	tagline,
	heading,
	description,
	sectionTitle,
	items,
	decorated = false,
}: RecentPressProps) => {
	const options: EmblaOptionsType = {
		align: 'start',
		containScroll: 'trimSnaps',
		dragFree: true,
	}
	const [emblaRef, emblaApi] = useEmblaCarousel(options)
	const [prevBtnDisabled, setPrevBtnDisabled] = useState(true)
	const [nextBtnDisabled, setNextBtnDisabled] = useState(true)

	const scrollPrev = useCallback(
		() => emblaApi && emblaApi.scrollPrev(),
		[emblaApi]
	)
	const scrollNext = useCallback(
		() => emblaApi && emblaApi.scrollNext(),
		[emblaApi]
	)

	// Effect to update button disabled states on scroll or resize
	useEffect(() => {
		if (!emblaApi) return
		const onSelect = () => {
			setPrevBtnDisabled(!emblaApi.canScrollPrev())
			setNextBtnDisabled(!emblaApi.canScrollNext())
		}
		emblaApi.on('select', onSelect)
		emblaApi.on('reInit', onSelect) // handles resize
		onSelect() // Set initial state
		return () => {
			emblaApi.off('select', onSelect).off('reInit', onSelect)
		}
	}, [emblaApi])

	return (
		<section className='bg-slate-50 py-16 sm:py-24'>
			<div className='container mx-auto max-w-7xl'>
				{/* block information which is option  */}
				<div className='mb-4 md:mb-8 px-4 max-w-5xl mx-auto'>
					<p className='text-sm font-bold uppercase tracking-wider text-emerald-600 mb-4'>
						<span className='bg-emerald-100/60 px-2 py-1 rounded'>
							{tagline}
						</span>
					</p>

					<h2 className='text-2xl font-medium md:text-4xl md:font-extrabold text-slate-800 max-w-[544px]'>
						{heading}
					</h2>

					<p className='text-slate-800 max-w-[544px]'>{description}</p>
				</div>

				{/* Header Block */}
				<div className='flex justify-between items-center mb-8 px-4 md:px-0 max-w-5xl mx-auto'>
					{sectionTitle && (
						<h3 className='text-2xl md:text-3xl font-bold text-slate-800'>
							{sectionTitle}
						</h3>
					)}
					<div className='flex gap-3'>
						{[
							{
								onClick: scrollPrev,
								disabled: prevBtnDisabled,
								icon: PrevIcon,
							},
							{
								onClick: scrollNext,
								disabled: nextBtnDisabled,
								icon: NextIcon,
							},
						].map((btn, index) => (
							<button
								key={index}
								onClick={btn.onClick}
								disabled={btn.disabled}
								className={cn(
									'p-2 rounded-full bg-[#009e74] border border-[#009e74] text-white transition-colors',
									'disabled:opacity-50 disabled:cursor-not-allowed'
								)}>
								<svg
									className='w-5 h-5'
									fill='none'
									stroke='currentColor'
									strokeWidth='2'
									viewBox='0 0 24 24'>
									<btn.icon />
								</svg>
							</button>
						))}
					</div>
				</div>

				{/* Carousel Area */}
				{/* margin-left auto allow the card to align with contents on right side but overflowing on the left side -- showing a peak of the card */}
				<div className={cn('overflow-hidden max-w-6xl', prevBtnDisabled ? "ml-auto" : "ml-0")} ref={emblaRef}>
					<div className='flex -ml-4'>
						{items.map((item) => (
							// Each slide has a flexible basis and padding for the "peek" effect
							<div
								key={item.id}
								className='flex-shrink-0 flex-grow-0 basis-4/5 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4 pl-4'>
                                <article className='h-full flex flex-col'>
                                    {/* main wrapper that house the SVG for decoration */}
									<div
										className={cn(											
											decorated ? 'relative overflow-hidden' : ''
                                        )}>
                                        {/* wrapper the icon */}
										<div
											className={cn(
												'relative aspect-[4/3] w-full rounded-xl flex items-center justify-center p-8',
												decorated ? item.bgColor : 'bg-white border',
												decorated ? 'relative overflow-hidden' : ''
											)}>
											<Image
												src={item.imageUrl}
												alt={`${item.title} logo`}
												// TODO: fix the fill by conditionally apply it to icons
												fill
												className={cn(
													'',
													decorated
														? 'object-contain h-10 w-10'
														: 'object-cover h-full w-full'
												)}
											/>
										</div>

										{/* dynamically add SGV to only card that are to be decorated */}
										{decorated && (
											<div className='absolute top-0 right-0'>
												<Image
													src='/assets/icons/benefits-pattern.svg'
													alt='decorated SVG'
													width={100}
													height={100}
													className='w-full h-auto z-20'
												/>
											</div>
										)}
									</div>
									<div className='pt-4 flex flex-col gap-2'>
										<h4 className='font-semibold text-slate-800  '>
											{item.title}
										</h4>
										{item.description && <p>{item.description}</p>}
										{item.articleUrl && (
											<div className='mt-auto'>
												<AnimatedArticleLink
													href={item.articleUrl ?? 'undefine url'}
												/>
											</div>
										)}
									</div>
								</article>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}

// --- 4. Demo Implementation ---

export const pressData: PressItem[] = [
	{
		id: 1,
		imageUrl: '/assets/press/mongo-db.svg',
		bgColor: 'bg-green-400',
		title: 'Digitizing Nigeria with Okra And MongoDB',
		articleUrl: '#',
	},
	{
		id: 2,
		imageUrl: '/assets/press/building.svg',
		bgColor: 'bg-indigo-500',
		title: 'Okra: Building Africa’s financial data network',
		articleUrl: '#',
	},
	{
		id: 3,
		imageUrl: '/assets/press/raise.svg',
		bgColor: 'bg-white border',
		title:
			'Nigerian fintech Okra raises $3.5M backed by Accenture Ventures and Susa Ventures',
		articleUrl: '#',
	},
	{
		id: 4,
		imageUrl: '/assets/press/forbes.svg',
		bgColor: 'bg-slate-700',
		title: 'The New Tycoons Ready For The Next Normal',
		articleUrl: '#',
	},
	{
		id: 5,
		imageUrl: '/assets/press/accenture.svg',
		bgColor: 'bg-white border',
		title: 'Project Spotlight Highlight: Okra',
		articleUrl: '#',
	},
]

export const RecentPressDemo = () => (
	<RecentPressSection
		sectionTitle='Recent press highlights'
		items={pressData}
	/>
)
