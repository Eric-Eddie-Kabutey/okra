// components/trusted-by-section.tsx
import Image from 'next/image';
import { LogoData } from '@/lib/types';

type TrustedByProps = {
  logos: LogoData[];
};

export function TrustedBySection({ logos }: TrustedByProps) {
  return (
    <div className="mt-10">
      <h3 className="text-sm text-gray-500 font-medium">Trusted by:</h3>
      <div className=" flex flex-wrap items-center justify-start gap-x-12 gap-y-8">
        {logos.map((logo) => (
          <div key={logo.alt} className="grayscale-0 hover:grayscale-0 transition-all filter">
            <Image
              src={logo.src}
              alt={`${logo.alt} logo`}
              width={logo.width}
              height={logo.height}
              className="object-contain w-32 h-32 md:w-27 md:h-27 lg:w-32 lg:h-32"
            />
          </div>
        ))}
      </div>
    </div>
  );
}