import React from 'react';
import Image from 'next/image';

// --- 1. Type Definitions for Reusability ---

type Certification = {
  id: number;
  imageUrl: string;
  label: string;
};

type ComplianceSectionProps = {
  title: string;
  description: string;
  certifications: Certification[];
};

// --- 2. Main Reusable "Compliance" Component ---

export const ComplianceSection = ({
  title,
  description,
  certifications,
}: ComplianceSectionProps) => {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4">
        
        {/* Centered Text Block */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-800">
            {title}
          </h2>
          <p className="mt-4 text-slate-600">
            {description}
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto">
          {certifications.map((cert) => (
            <div key={cert.id} className="flex flex-col items-center text-center">
              <div className="relative h-28 w-28">
                 <Image
                    src={cert.imageUrl}
                    alt={`${cert.label} Badge`}
                    width={112}
                    height={112}
                    className="object-contain"
                  />
              </div>
              <p className="mt-8 text-sm font-semibold text-slate-700">
                {cert.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};


// --- 3. Demo Implementation ---

// Placeholder data that matches the content in the screenshot
const certificationsData: Certification[] = [
  {
    id: 1,
    // Using a generic placeholder that looks very similar to the original
    imageUrl: '/assets/icons/iso-bcms.png', 
    label: 'Business Continuity Management System',
  },
  {
    id: 2,
    imageUrl: '/assets/icons/iso-sms.png',
    label: 'Service Management System',
  },
  {
    id: 3,
    imageUrl: '/assets/icons/iso-isms.png',
    label: 'Information Security Management System',
  },
];

// This is how you would use the component in your app.
export const ComplianceSectionDemo = () => (
  <ComplianceSection
    title="Certified for compliance"
    description="We have certifications in Business Continuity Management, Service Management and Information Security Management."
    certifications={certificationsData}
  />
);