// components/build-faster-section.tsx
import { STATS_DATA } from '@/lib/data/stats-data';
// import { BannerPattern } from './ui/icons'; // Reusing the banner SVG
import { AnimatedStat } from './animated-stat';

export function BuildFaster() {
  return (
    <section className="relative bg-[#222c3b] text-white">
      <div className="container max-w-[1100px] mx-auto py-14 px-4 md:px-8">
      {/* Decorative SVGs */}
      <div aria-hidden="true" className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4 opacity-10">
        {/* <BannerPattern className="w-[500px] h-auto" /> */}
      </div>
      <div aria-hidden="true" className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 opacity-10 transform -scale-100">
        {/* <BannerPattern className="w-[500px] h-auto" /> */}
      </div>
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Animated Gradient Heading */}
        <h2 
          className="text-5xl md:text-6xl font-bold bg-gradient-to-r 
                     from-green-400 via-yellow-300 to-teal-200 
                     bg-clip-text text-transparent animate-gradient-shift"
          style={{ backgroundSize: '400% 400%' }} // Control gradient size for smooth animation
        >
          Build. Easier. Faster
        </h2>
        
        {/* separator */}
        <hr className='w-full h-3 border-white/10 mt-14' />
        {/* Stats Grid */}
        <div className="my-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS_DATA.map((stat) => (
              <div key={stat.id}>
                <AnimatedStat 
                  to={stat.value} 
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  className="block text-4xl md:text-5xl font-bold"
                />
                <p className="text-gray-400 text-lg mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <hr className='w-full h-3 border-white/10 mb-14' />
        </div>
        </div>
    </section>
  );
}