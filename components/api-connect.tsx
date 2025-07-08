// // components/api-connect-section.tsx
// "use client";

// import { useState, useEffect, useRef } from 'react';
// import Link from 'next/link';
// import { useInView } from 'react-intersection-observer';
// import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
// import { dark } from 'react-syntax-highlighter/dist/esm/styles/prism';
// import { Button } from './ui/button';

// // The full code snippet to be "typed" out
// const fullCode = `
// import Okra from "okra-js"

// Okra.buildWithOptions({
//     name: "Peter the builder",
//     env: "production-sandbox",
//     key: "", //Your key from okra dashboard
//     token: "", //Your token from okra dashboard
//     onSuccess: function(data){
//         console.log('options success', data)
//     },
//     onClose: function(data){
//         console.log('options close', data)
//     }
// })

// Okra.buildWithShortUrl({
//     short_url: "" //Your short url from the app builder
// })
// `.trim();

// // Renamed to follow component naming conventions and match previous implementations
// export function ApiConnect() {
//   const [displayedCode, setDisplayedCode] = useState('');
//   const [hasAnimated, setHasAnimated] = useState(false);

//   // This hook will tell us when the component is in view
//   const { ref, inView } = useInView({
//     threshold: 0.4, // Trigger when 40% of the component is visible
//     triggerOnce: true, // This is a performance optimization
//   });
  
//   // A ref to keep track of the animation interval
//   // --- THIS IS THE FIX ---
//   const intervalRef = useRef<NodeJS.Timeout | null>(null);

//   useEffect(() => {
//     // Start animation only when it's in view and hasn't animated before
//     if (inView && !hasAnimated) {
//       setHasAnimated(true);
//       let i = 0;
//       intervalRef.current = setInterval(() => {
//         if (i < fullCode.length) {
//           setDisplayedCode(fullCode.substring(0, i + 1));
//           i++;
//         } else {
//           // Clear interval when done
//           if (intervalRef.current) {
//             clearInterval(intervalRef.current);
//           }
//         }
//       }, 15); // Adjust typing speed here (lower is faster)
//     }

//     // Cleanup function to clear interval if component unmounts
//     return () => {
//       if (intervalRef.current) {
//         clearInterval(intervalRef.current);
//       }
//     };
//   }, [inView, hasAnimated]);

//   return (
//     <section ref={ref} className="bg-[#222c3b] text-white py-24">
//       <div className="container max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
//           {/* 1. Text Content (Hidden on mobile/tablet) */}
//           <div className="hidden lg:block">
//             <h2 className="text-4xl font-bold">
//               One API for all financial data
//             </h2>
//             <p className="mt-4 text-lg text-gray-300 max-w-md">
//               Implement any or all of Okra&#39;s products with just a few
//               lines of code in any language!
//             </p>
//             <Button asChild size="lg" className="mt-8 bg-green-500 hover:bg-green-600 text-white font-semibold">
//               <Link href="#">Explore Okra docs</Link>
//             </Button>
//           </div>

//           {/* 2. Code Section */}
//           <div className="bg-[#344053] rounded-lg p-6 shadow-2xl min-h-[540px]">
//             <SyntaxHighlighter
//               language="javascript"
//               style={dark} // Use the imported atomDark style object
//               showLineNumbers={false} 
//               customStyle={{ 
//                 margin: 0, 
//                 padding: 0, 
//                 background: 'transparent',
//                 fontFamily: 'monospace',
//                 fontSize: '0.875rem',
//               }}
//               codeTagProps={{
//                 style: {
//                   fontFamily: 'inherit',
//                 }
//               }}
//             >
//               {displayedCode}
//             </SyntaxHighlighter>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }