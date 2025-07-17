// "use client";

// import { useState, useEffect, useRef } from 'react';

// type ScrollDirection = 'up' | 'down' | null;

// export function useScrollTracker() {
//   const [isAtTop, setIsAtTop] = useState(true);
//   const [scrollDirection, setScrollDirection] = useState<ScrollDirection>(null);
//   const lastScrollY = useRef(0);

//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScrollY = window.scrollY;

//       // Check if at the top
//       setIsAtTop(currentScrollY < 10); 

//       // Determine scroll direction
//       if (currentScrollY > lastScrollY.current && currentScrollY > 10) {
//         setScrollDirection('down');
//       } else if (currentScrollY < lastScrollY.current) {
//         setScrollDirection('up');
//       }
      
//       lastScrollY.current = currentScrollY;
//     };

//     window.addEventListener('scroll', handleScroll, { passive: true });

//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//     };
//   }, []);

//   return { isAtTop, scrollDirection };
// }


'use client'

import { useState, useEffect, useRef } from 'react'

export function useScrollTracker() {
	// State for the values we want to expose to the component
	const [isAtTop, setIsAtTop] = useState(true)
	const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up')

	// Use a ref to store the last scroll position without causing re-renders
	const lastScrollY = useRef(0)

	useEffect(() => {
		const handleScroll = () => {
			const currentScrollY = window.scrollY

			// 1. Determine if we are at the top of the page
			// We only update state if the value has actually changed
			if (currentScrollY === 0) {
				if (!isAtTop) setIsAtTop(true)
			} else {
				if (isAtTop) setIsAtTop(false)
			}

			// 2. Determine scroll direction
			// We only update state if the direction has actually changed
			if (currentScrollY > lastScrollY.current) {
				if (scrollDirection !== 'down') setScrollDirection('down')
			} else {
				if (scrollDirection !== 'up') setScrollDirection('up')
			}

			// 3. Update the ref with the new scroll position for the next event
			lastScrollY.current = currentScrollY
		}

		// Add event listener when the component mounts
		window.addEventListener('scroll', handleScroll)

		// Clean up the event listener when the component unmounts
		return () => {
			window.removeEventListener('scroll', handleScroll)
		}
		// IMPORTANT: The empty dependency array [] ensures this effect runs only ONCE
		// on mount and the cleanup function runs only once on unmount.
		// We reference `isAtTop` and `scrollDirection` from state inside the handler,
		// which is fine because React's state setters guarantee access to the latest state.
	}, [isAtTop, scrollDirection]) // Dependencies are needed to avoid stale state in the handler

	return { isAtTop, scrollDirection }
}