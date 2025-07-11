"use client"; 

import React, { useState } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { TeamMember } from '@/types/our-team';


type OurTeamProps = {
  tagline: string;
  heading: string;
  description: string;
  quote: string;
  quoteAuthor: string;
  quoteRole: string;
  ctaLink: {
    label: string;
    href: string;
  };
  members: TeamMember[];
};

export const OurTeam = ({
  tagline,
  heading,
  description,
  quote,
  quoteAuthor,
  quoteRole,
  ctaLink,
  members,
}: OurTeamProps) => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <>
      <section className="bg-white py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          {/* Main layout container: stacked on mobile, row on desktop */}
          <div className="flex flex-col lg:flex-row lg:gap-16">
            
            {/* 1. Text Area (Left Column) */}
            {/* The `lg:sticky` class makes this column fixed while scrolling on large screens */}
            <div className="lg:w-1/3 lg:sticky lg:top-24 self-start">
              <p className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-2">
                <span className="bg-emerald-100/60 px-2 py-1 rounded">{tagline}</span>
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4">
                {heading}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                {description}
              </p>
              <a 
                href={ctaLink.href}
                className="inline-block bg-emerald-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-emerald-600 transition-colors shadow-md"
              >
                {ctaLink.label}
              </a>
              <blockquote className="mt-12 border-l-4 border-gray-200 pl-6">
                <p className="text-slate-600 italic">
                  &quot;{quote}&quot;
                </p>
                <footer className="mt-4">
                  <p className="font-semibold text-slate-800">{quoteAuthor}</p>
                  <p className="text-sm text-slate-500">{quoteRole}</p>
                </footer>
              </blockquote>
            </div>

            {/* Spacer for mobile layout */}
            <div className="lg:hidden h-12 w-full"></div>

            {/* 2. Showcase Area (Right Column - Image Gallery) */}
            <div className="lg:w-2/3">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {members.map((member) => (
                  <button
                    key={member.id}
                    onClick={() => setSelectedMember(member)}
                    className="group relative aspect-square overflow-hidden rounded-xl"
                  >
                    <Image
                      src={member.imageUrl}
                      alt={`Photo of ${member.name}`}
                      fill
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* The Modal/Dialog for displaying member details */}
      <Dialog open={!!selectedMember} onOpenChange={(isOpen) => !isOpen && setSelectedMember(null)}>
        <DialogContent className="max-w-3xl p-0 border-none">
          {selectedMember && (
            <div className="flex flex-col sm:flex-row">
              <div className="relative w-full sm:w-1/2 aspect-square sm:aspect-auto">
                <Image
                  src={selectedMember.imageUrl}
                  alt={`Enlarged photo of ${selectedMember.name}`}
                  fill
                  className="object-cover rounded-t-lg sm:rounded-l-lg sm:rounded-tr-none"
                />
              </div>
              <div className="p-8 sm:w-1/2">
                <h3 className="text-2xl font-bold text-slate-800">{selectedMember.name}</h3>
                {selectedMember.role && <p className="text-emerald-600 font-semibold mt-1">{selectedMember.role}</p>}
                {selectedMember.bio && <p className="text-slate-600 mt-4">{selectedMember.bio}</p>}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
