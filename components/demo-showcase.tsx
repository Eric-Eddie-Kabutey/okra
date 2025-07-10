'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import { motion, useAnimation } from 'framer-motion'
import { CountryDemo, DemoItem } from '@/types/demo-country'
import { WavyBackground } from './ui/icons'

// The animated flow of icons and dashes
const AnimatedFlow = ({ icons }: { icons: string[] }) => {
	const controls = useAnimation()

	React.useEffect(() => {
		const sequence = async () => {
			while (true) {
				await controls.start('visible')
				await new Promise((resolve) => setTimeout(resolve, 2000)) // Pause
				await controls.start('hidden')
				await new Promise((resolve) => setTimeout(resolve, 500)) // Brief pause before restart
			}
		}
		sequence()
	}, [controls])

	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: { staggerChildren: 0.1, delayChildren: 0.2 },
		},
	}

	const itemVariants = {
		hidden: { opacity: 0, x: -10 },
		visible: { opacity: 1, x: 0 },
	}

	return (
		<div className='flex items-center justify-between w-full h-16'>
			<motion.div
				className='flex -space-x-4'
				animate={{ x: [0, 8, 0] }}
				transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
				{icons.slice(0, 2).map((icon, i) => (
					<Image
						key={i}
						src={icon}
						alt={`icon-${i}`}
						width={40}
						height={40}
						className='bg-white rounded-full shadow-md border'
					/>
				))}
			</motion.div>

			<motion.div
				className='flex gap-1.5'
				variants={containerVariants}
				initial='hidden'
				animate={controls}>
				{Array.from({ length: 10 }).map((_, i) => (
					<motion.span
						key={i}
						className='w-2 h-1 bg-gray-300 rounded-full'
						variants={itemVariants}
					/>
				))}
			</motion.div>

			<motion.div
				className='flex -space-x-4'
				animate={{ x: [0, -8, 0] }}
				transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
				{icons.slice(2, 4).map((icon, i) => (
					<Image
						key={i}
						src={icon}
						alt={`icon-${i}`}
						width={40}
						height={40}
						className='bg-white rounded-full shadow-md border'
					/>
				))}
			</motion.div>
		</div>
	)
}

// A single demo card
const DemoCard = ({ title, description, icons, isComingSoon }: DemoItem) => {
	const [isDialogOpen, setIsDialogOpen] = useState(false)
	return (
		<div className='flex flex-col h-full'>
			<div className='relative bg-indigo-50/50 p-6 rounded-t-2xl overflow-hidden -z-0'>
				<WavyBackground />
				<div className='bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-inner'>
					<AnimatedFlow icons={icons} />
				</div>
			</div>
			<div className='p-6 bg-white rounded-b-2xl border border-t-0 border-gray-200 flex-grow flex flex-col'>
				<h3 className='text-lg font-bold text-slate-800 flex items-center gap-2'>
					{title}
					{isComingSoon && (
						<span className='text-xs bg-green-100 text-green-800 font-semibold px-2 py-0.5 rounded-full'>
							COMING SOON
						</span>
					)}
				</h3>
				<p className='text-sm text-slate-600 mt-2 mb-4 flex-grow'>
					{description}
				</p>

				<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
					<DialogTrigger asChild>
						<button
							disabled={isComingSoon}
							className='font-semibold text-emerald-600 self-start group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'>
							Launch demo
							<span className='inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none'>
								→
							</span>
						</button>
					</DialogTrigger>
					<DialogContent className='w-screen h-screen max-w-full rounded-none border-none bg-white p-6 flex flex-col justify-center items-center'>
						<h2 className='text-2xl font-bold'>Demo Unavailable</h2>
						<p className='text-slate-500 mt-2'>
							This feature is currently under development.
						</p>
						<button
							onClick={() => setIsDialogOpen(false)}
							className='mt-6 bg-slate-800 text-white px-4 py-2 rounded-lg'>
							Close
						</button>
					</DialogContent>
				</Dialog>
			</div>
		</div>
	)
}

export const DemoShowcase = ({ countries }: { countries: CountryDemo[] }) => {
	return (
		<section className='bg-gray-50 py-16 sm:pt-8 sm:pb-24'>
			<div className='container mx-auto max-w-5xl px-4'>
				<Tabs defaultValue={countries[0]?.name} className='w-full'>
					<ScrollArea className='w-full text-center whitespace-nowrap rounded-lg'>
						<TabsList className='inline-flex  h-auto p-1.5 bg-gray-200/70 rounded-xl shadow-inner-sm'>
							{countries.map((country) => (
								<TabsTrigger
									key={country.name}
									value={country.name}
									className='px-4 py-2.5 flex items-center gap-2 cursor-pointer data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:cursor-not-allowed'>
									<Image
										src={country.flagUrl}
										alt={`${country.name} flag`}
										width={20}
										height={15}
									/>
									<span className='font-semibold'>{country.name}</span>
								</TabsTrigger>
							))}
						</TabsList>
						<ScrollBar orientation='horizontal' />
					</ScrollArea>

					{countries.map((country) => (
						<TabsContent
							key={country.name}
							value={country.name}
							className='mt-12'>
							<div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
								{country.demos.map((demo) => (
									<DemoCard key={demo.title} {...demo} />
								))}
							</div>
						</TabsContent>
					))}
				</Tabs>
			</div>
		</section>
	)
}
