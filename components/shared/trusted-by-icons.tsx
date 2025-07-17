// components/trusted-by-section.tsx
import Image from 'next/image';
import { LogoData } from '@/lib/types';

type TrustedByProps = {
  logos: LogoData[];
};

export function TrustedBySection({ logos }: TrustedByProps) {
  return (
    <div>
      <h3 className="text-sm md:text-base text-gray-500 font-medium">Trusted by:</h3>
      <div className=" flex flex-wrap items-center justify-start gap-x-12 gap-y-8">
        {logos.map((logo) => (
          <div key={logo.alt} className="grayscale-0 hover:grayscale-0 transition-all filter">
            <Image
              src={logo.src}
              alt={`${logo.alt} logo`}
              width={logo.width || 100}
              height={logo.height || 100}
              className="object-contain w-22 h-22 md:w-24 md:h-24 lg:w-29 lg:h-29"
            />
          </div>
        ))}
      </div>
    </div>
  );
}