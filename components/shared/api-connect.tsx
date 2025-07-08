"use client"
import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'; // Adjust path if needed


// --- Prop Types (as defined in the prompt) ---

type ApiConnectProps = {
  tagline?: string;
  title: string;
  description?: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
  code: string;
};


// --- The Reusable ApiConnect Component ---

export const ApiConnect = ({
  tagline,
  title,
  description,
  buttonLabel,
  onButtonClick,
  code,
}: ApiConnectProps) => {
  return (
    <section className="bg-slate-800 text-white py-16 sm:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">

          {/* 1. Text Area (Left) */}
          <div className="lg:w-1/2 text-center lg:text-left">
            {tagline && (
              <p className="text-sm font-bold uppercase tracking-wider text-emerald-400 mb-2">
                <span className="bg-emerald-400/20 px-2 py-1 rounded">{tagline}</span>
              </p>
            )}
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              {title}
            </h2>
            {description && (
              <p className="text-slate-300 leading-relaxed max-w-md mx-auto lg:mx-0 mb-8">
                {description}
              </p>
            )}
            {buttonLabel && onButtonClick && (
              <button
                onClick={onButtonClick}
                className="bg-emerald-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-emerald-600 transition-colors duration-300 transform hover:scale-105"
              >
                {buttonLabel}
              </button>
            )}
          </div>

          {/* 2. Code Section (Right) */}
          <div className="lg:w-1/2 w-full">
            <ScrollArea className="h-122 w-full bg-slate-900/70 border border-slate-700 rounded-lg shadow-2xl">
              {/* <pre className="p-6 text-sm">
                </pre> */}
                {/* <code className="font-mono text-slate-300">
                </code> */}
                  <SyntaxHighlighter language="javascript" style={atomDark}>                
                  {code}
                  </SyntaxHighlighter>
              <ScrollBar orientation="vertical" />
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </div>
          
        </div>
      </div>
    </section>
  );
};
