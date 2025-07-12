"use client"; // This component uses hooks, so it must be a client component

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { cn } from '@/lib/utils'; // Assuming Shadcn UI setup for utility
import { TeamMemberStory } from '@/types/careers';


type MeetTheTeamProps = {
  tagline: string;
  title: string;
  description: string;
  stories: TeamMemberStory[];
};

// --- 2. Helper Icon Components ---

const PrevIcon = () => <path d="M15 18l-6-6 6-6" />;
const NextIcon = () => <path d="M9 18l6-6-6-6" />;
const QuoteIcon = () => (
    <svg width="40" height="28" viewBox="0 0 40 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 28H0V16C0 7.12 7.12 0 16 0V8C11.56 8 8 11.56 8 16V28ZM40 16C40 7.12 32.88 0 24 0V8C28.44 8 32 11.56 32 16V28H40V16Z" fill="currentColor"/>
    </svg>
);

// --- 3. Main "Meet The Team" Component ---

export const MeetTheTeamSection = ({ tagline, title, description, stories }: MeetTheTeamProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setPrevBtnDisabled(!emblaApi.canScrollPrev());
      setNextBtnDisabled(!emblaApi.canScrollNext());
    };
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    onSelect();
    return () => {
        emblaApi.off('select', onSelect).off('reInit', onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="bg-white py-16 sm:py-24">
      {/* Static Header Section */}
      <div className="container mx-auto max-w-7xl px-4 mb-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8">
          <div className="max-w-xl">
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-2">
              <span className="bg-emerald-100/60 px-2 py-1 rounded">{tagline}</span>
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800">{title}</h2>
            <p className="text-slate-600 mt-4">{description}</p>
          </div>
          <div className="flex gap-3 self-start sm:self-end">
            {[
              { onClick: scrollPrev, disabled: prevBtnDisabled, icon: PrevIcon },
              { onClick: scrollNext, disabled: nextBtnDisabled, icon: NextIcon },
            ].map((btn, index) => (
              <button
                key={index}
                onClick={btn.onClick}
                disabled={btn.disabled}
                className="p-3 rounded-full bg-slate-100 border border-gray-200 text-gray-500 transition-colors hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><btn.icon /></svg>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Carousel Section */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {stories.map((story) => (
            <div key={story.id} className="flex-[0_0_100%] min-w-0">
              <div className={cn('py-16 sm:py-24 text-white', story.bgColor)}>
                <div className="container mx-auto max-w-7xl px-4">
                  <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    {/* Left Column: Text */}
                    <div className="lg:w-1/2">
                      <blockquote className="text-xl md:text-2xl leading-relaxed">
                        {story.quote}
                      </blockquote>
                      <footer className="mt-6">
                        <span className="font-semibold">{story.name}</span>
                        <span className="mx-2 text-white/50">•</span>
                        <span>{story.role}</span>
                      </footer>
                      <a href="#" className="mt-8 inline-block bg-white text-slate-800 font-semibold py-3 px-6 rounded-lg hover:bg-slate-50 transition-colors shadow-md">
                        Read story
                      </a>
                    </div>
                    {/* Right Column: Image */}
                    <div className="lg:w-1/2 flex justify-center">
                      <div className="relative w-[300px] h-[350px] sm:w-[350px] sm:h-[400px]">
                        <Image
                          src={story.imageUrl}
                          alt={`Photo of ${story.name}`}
                          fill
                          className="object-cover rounded-2xl shadow-2xl"
                        />
                        <div className={cn("absolute -top-6 -right-6 p-4 rounded-xl", story.accentColor)}>
                           <div className="text-white/80"><QuoteIcon /></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


// --- 4. Demo Implementation ---

export const teamStoriesData: TeamMemberStory[] = [
    {
        id: 1,
        name: 'Ital Hersch',
        role: 'Senior Software Engineer',
        quote: "That’s an interesting one, and I can’t say for sure. However, a couple of months before my first anniversary at Reblaze, I started to compare career paths in cybersecurity and fintech. For aome reason, the thought of switching to fintech came up because, from the outside, it looked fast-paced, and I loved that. Thankfully, I was not disappointed.",
        imageUrl: '/assets/image/careers/people-itai.png', // Placeholder
        bgColor: 'bg-indigo-600',
        accentColor: 'bg-yellow-400',
    },
    {
        id: 2,
        name: 'Dayo Fasan',
        role: 'Customer Success Lead',
        quote: "The People, the Vision, and the Culture. The people are super friendly and willing to help at every point, and averyone understands the importance of their role and how it fits into a collective in driving growth. Collaboration is super easy, and the culture makes tasking work fun and fulfilling at the same time.",
        imageUrl: '/assets/image/careers/people-dayo.png', // Placeholder
        bgColor: 'bg-teal-600',
        accentColor: 'bg-yellow-400',
    }
];

export const MeetTheTeamDemo = () => (
    <MeetTheTeamSection
        tagline="MEET OKRA"
        title="Meet the people behind Okra."
        description="We are proud of what we are building, but none of it would be possible without the team building it."
        stories={teamStoriesData}
    />
);