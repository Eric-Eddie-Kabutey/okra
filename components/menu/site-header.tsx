'use client'
import { cn } from '@/lib/utils'
import { useScrollTracker } from '@/hooks/use-scroll-tracker'

import MainNavigation from './main-navigation'
import Banner from '../banner'

// --- Main Header Component (Unchanged) ---
export function SiteHeader() {
	const { isAtTop, scrollDirection } = useScrollTracker()
	const isVisible = isAtTop || scrollDirection === 'up'

	return (
		<header
			className={cn(
				'fixed top-0 left-0 w-full z-50 transition-transform duration-300 ease-in-out',
				{
					'translate-y-0': isVisible,
					'-translate-y-full': !isVisible,
				}
			)}>
			{/* banner is visible when at top */}
			<Banner isVisible={isAtTop} />
			{/* main navigation */}
			<MainNavigation />
		</header>
	)
}
