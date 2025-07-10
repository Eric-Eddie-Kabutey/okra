'use client'

import React from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils' // Assumes Shadcn UI setup for utility
import Link from 'next/link'

// --- 1. Type Definitions (as per prompt) ---

type HeroProps = {
	tagline: string
	title: React.ReactNode // Using ReactNode for flexibility (e.g., <br /> tags)
	description?: string
	primaryLink?: {
		label?: string
		href?: string
	}
	secondaryLink?: {
		label?: string
		href?: string
	}
	backgroundColor?: string // e.g., 'bg-slate-100'
	imageUrl: string
	imageOffset?: {
		marginBottom?: string // e.g., '-5rem'
		marginRight?: string // e.g., '-2.5rem'
	}
	imageSize?: {
		width?: number // e.g, '300'
		height?: number // e.g, '300'
	}
}

// --- Main Reusable Hero Section Component ---

export const HeroSection = ({
	tagline,
	title,
	description,
	primaryLink,
	secondaryLink,
	backgroundColor = 'bg-slate-100', // Default background color
	imageUrl,
	imageOffset = { marginBottom: '-5rem', marginRight: '0rem' }, // Default offsets
	imageSize = { width: 1200, height: 750 },
}: HeroProps) => {
	// Create an inline style object for the image wrapper.
	// This is the correct way to apply dynamic offsets, as Tailwind's JIT compiler
	// cannot build classes from concatenated strings.
	const imageWrapperStyle: React.CSSProperties = {
		marginBottom: imageOffset.marginBottom,
		marginRight: imageOffset.marginRight,
	}

	const imageSizeStyles: React.CSSProperties = {
		width: imageSize.width,
		height: imageSize.height,
	}

	return (
		// The `overflow-hidden` is crucial to contain the image that "breaks out" of the layout.
		<section
			className={cn(
				'relative py-20 md:py-22 overflow-hidden',
				backgroundColor
			)}>
			<div className='container mx-auto max-w-5xl px-4'>
				<div className='flex flex-col md:flex-row items-start gap-0'>
					{/* 1. Text Area */}
					<div className='md:w-1/2 '>
						{tagline && (
							<p className='text-sm font-bold uppercase tracking-wider text-slate-500 mb-4'>
								{tagline}
							</p>
						)}
						<h1 className='text-4xl md:text-3xl lg:text-4xl font-extrabold text-slate-800 leading-tight mb-6'>
							{title}
						</h1>
						{description && (
							<p className='text-lg text-slate-600 max-w-lg mx-auto md:mx-0 mb-8'>
								{description}
							</p>
						)}
						<div className='flex justify-center md:justify-start gap-4'>
							{primaryLink && (
								<Link
									href={primaryLink.href ?? '#'}
									className='bg-emerald-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-emerald-600 transition-colors shadow-md'>
									{primaryLink.label}
								</Link>
							)}
							{secondaryLink && (
								<Link
									href={secondaryLink.href ?? '#'}
									className='bg-white text-slate-700 font-semibold py-3 px-6 rounded-lg hover:bg-slate-50 border border-slate-300 transition-colors shadow-sm'>
									{secondaryLink.label}
								</Link>
							)}
						</div>
					</div>

					{/* 2. Figure Area */}
					<div className='hidden md:block md:w-1/2 relative'>
						<div style={imageWrapperStyle}>
							<Image
								src={imageUrl ?? '/default-icon.png'}
								alt='Hero image showcasing product features'								
								style={imageSizeStyles} // image spaces
								width={100} // satisfy typescript
								height={100} // satisfy typescript
								className='w-full h-auto object-contain rounded-lg'
								priority // Good practice for hero images to load them faster
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
