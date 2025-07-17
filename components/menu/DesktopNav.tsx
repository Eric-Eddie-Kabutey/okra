// components/menu/DesktopNav.tsx
'use client'

import * as React from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
	navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { NAVIGATION_DATA } from '@/lib/data' // Use our unified data
import type { NavLink } from '@/types/navigation'
import Image from 'next/image'

// A reusable component for the list items in the dropdown
const ListItem = React.forwardRef<
	React.ElementRef<'a'>,
	React.ComponentPropsWithoutRef<'a'> & { link: NavLink }
>(({ className, link, ...props }, ref) => {
	return (
		<li>
			<NavigationMenuLink asChild>
				<Link
					ref={ref}
					href={link.href}
					className={cn(
						'group flex flex-row items-start justify-start gap-x-1 rounded-md p-3 text-sm leading-6 hover:bg-gray-50',
						className
					)}
					{...props}>					
						<span
							className='h-6 w-6 text-gray-600 group-hover:text-green-600 inline-block'
							aria-hidden='true'>
							{link.icon && (
								<Image
									src={link.icon}
									alt={link.description}
									width={100}
									height={100}
									className='w-full h-full'
								/>
							)}
						</span>
					<div>
						<div className='flex items-center gap-2 font-semibold text-gray-900'>							
							<p className='text-sm'>{link.label}</p>
							{link.isBeta && (
								<span className='bg-green-100 text-green-700 text-xs font-bold rounded-full'>
									BETA
								</span>
							)}
						</div>
						<p className='text-xs text-gray-600'>{link.description}</p>
					</div>
				</Link>
			</NavigationMenuLink>
		</li>
	)
})
ListItem.displayName = 'ListItem'

export default function DesktopNav() {
	return (
		<NavigationMenu>
			<NavigationMenuList>
				{NAVIGATION_DATA.map((category) =>
					// If the category has sub-links, create a dropdown trigger
					category.links && category.links.length > 0 ? (
						<NavigationMenuItem key={category.title}>
							<NavigationMenuTrigger>{category.title}</NavigationMenuTrigger>
							<NavigationMenuContent>
								{/* 
                  This is the main fix. We use a large fixed width on the container.
                  The viewport will expand to fit this content and center it.
                */}
								<div className='grid gap-x-8 gap-y-10 px-6 lg:grid-cols-12 lg:w-[1100px] mx-auto'>
									{/* Left side with main links */}
									<div className='lg:col-span-8 p-4'>
										<p className='font-semibold text-gray-900 mb-4'>
											{category.title}
										</p>
										<hr className='w-full h-2' />
										<ul className='mt-2 grid grid-cols-1 gap-x-6 gap-y-1 md:grid-cols-3 sm:gap-y-4'>
											{category.links.map((link) => (
												<ListItem key={link.label} link={link} />
											))}
										</ul>
										<div className='mt-6 border-t border-gray-200 pt-4'>
											<Link
												href={category.href}
												className='text-sm font-semibold leading-6 text-green-600 hover:text-green-700'>
												See all {category.title.toLowerCase()} →
											</Link>
										</div>
									</div>

									{/* Right side with featured links (optional) */}
									{category.featured && (
										<div className='bg-[#f4f6f8] lg:col-span-4 lg:border-l lg:border-gray-200 lg:pl-8 p-4'>
											{category.featured.map((feature) => (
												<div key={feature.title}>
													<p className='font-semibold text-gray-900 mb-4'>
														{feature.title}
													</p>
													<hr className='w-full h-2' />
													<ul className='mt-4 space-y-3'>
														{feature.items.map((item) => (
															<ListItem key={item.label} link={{ ...item, href: item.href ?? '#', description: item.description ?? '', icon: item.icon ?? '' }} />
														))}
													</ul>
												</div>
											))}
										</div>
									)}
								</div>
							</NavigationMenuContent>
						</NavigationMenuItem>
					) : (
						// Otherwise, render a simple link
						<NavigationMenuItem key={category.title}>
							<Link href={category.href} legacyBehavior passHref>
								<NavigationMenuLink className={navigationMenuTriggerStyle()}>
									{category.title}
								</NavigationMenuLink>
							</Link>
						</NavigationMenuItem>
					)
				)}
			</NavigationMenuList>
		</NavigationMenu>
	)
}
