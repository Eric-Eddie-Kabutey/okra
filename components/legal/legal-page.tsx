// src/components/legal-page.tsx

import React from 'react';
import {
  type LegalPageData,
  type Section,
  type ContentBlock,
  type RichText,
  type RichTextSegment,
} from '@/types/legal'; // Adjust path as needed

// --- HELPER COMPONENT: RichTextRenderer ---
interface RichTextRendererProps {
  content: RichText;
}

const RichTextRenderer: React.FC<RichTextRendererProps> = ({ content }) => {
  if (!content) return null;

  // Type guard to check if content is a simple string
  if (typeof content === 'string') {
    return <>{content}</>;
  }

  // If not a string, it must be RichTextSegment[]
  return (
    <>
      {content.map((segment: RichTextSegment, index: number) => {
        switch (segment.type) {
          case 'text':
            return <span key={index}>{segment.value}</span>;
          case 'link':
            return (
              <a
                href={segment.href}
                key={index}
                className="text-primary font-medium hover:underline"
              >
                {segment.value}
              </a>
            );
          default:
            return null;
        }
      })}
    </>
  );
};

// --- UI COMPONENT: ContentBlock ---
interface ContentBlockProps {
  block: ContentBlock;
}

const ContentBlockComponent: React.FC<ContentBlockProps> = ({ block }) => {
  // TypeScript's discriminated union works perfectly here
  switch (block.type) {
    case 'paragraph':
      return (
        <p className="text-foreground/90 leading-relaxed">
          <RichTextRenderer content={block.content} />
        </p>
      );
    case 'list':
      return (
        <ul className="list-disc space-y-2 pl-5 text-foreground/90">
          {block.items.map((item, index) => (
            <li key={index}>
              <RichTextRenderer content={item} />
            </li>
          ))}
        </ul>
      );
    default:
      return null;
  }
};

// --- MAIN COMPONENT: LegalPage ---
interface LegalPageProps {
  pageData: LegalPageData;
}

export const LegalPage: React.FC<LegalPageProps> = ({ pageData }) => {
  const { pageTagline, documentTitle, effectiveDate, description, sections } = pageData;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 mt-32 md:mt-48">
      {/* Page Header */}
          <header className="mb-10 md:mb-30 pb-6 border-b border-border flex flex-col gap-4 md:gap-6">  
              {/* tagline */}
              <span className='uppercase text:sm md:text-1xl text-muted-foreground'>{pageTagline}</span>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
          {documentTitle}
              </h1>
              {/* optional description */}
              {description && (
                  <p className='text-1xl '>{description}</p>
              )}
              {/* optional render effective date */}
       {effectiveDate && ( <p className="mt-2 text-sm md:text-1xl text-muted-foreground">
          Effective Date: {effectiveDate}
        </p>)}
      </header>

      {/* Page Content Sections */}
      <main className="space-y-12">
        {sections.map((section: Section) => (
            <section key={section.id} id={section.id} className="space-y-4">                              
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              {section.title}
            </h2>
            <div className="space-y-4">
              {section.content.map((block, index) => (
                <ContentBlockComponent key={index} block={block} />
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
};