// src/lib/types/legal.ts

// A segment of rich text can be plain text or a link
interface TextSegment {
  type: 'text';
  value: string;
}

interface LinkSegment {
  type: 'link';
  value: string;
  href: string;
}

// A union type for any rich text segment
export type RichTextSegment = TextSegment | LinkSegment;

// The content of a paragraph or list item can be a simple string or an array of segments
export type RichText = string | RichTextSegment[];

// Content blocks can be paragraphs or lists
interface ParagraphBlock {
  type: 'paragraph';
  content: RichText;
}

interface ListBlock {
  type: 'list';
  items: RichText[];
}

// A union type for any content block
export type ContentBlock = ParagraphBlock | ListBlock;

// A section of the legal document
export interface Section {
  id: string;
  title: string;
  content: ContentBlock[];
}

// The top-level type for the entire legal page data object
export interface LegalPageData {
  pageTagline: string;
  pageId: string;
  pageTitle: string;
  subtitle?: string;
    documentTitle: string;
    description?: string;
  effectiveDate?: string;
  sections: Section[];
}