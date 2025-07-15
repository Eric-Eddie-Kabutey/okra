
import Link from 'next/link';
import Image from 'next/image';
import type { UseCase } from '@/lib/types';

export function UseCaseCard({ useCase }: { useCase: UseCase }) {
  return (
    <Link 
      href={useCase.href} 
      // The 'group' class is essential for the hover effect on child elements
      className="group block bg-white p-8 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      <Image 
        src={useCase.iconSrc} 
        alt={`${useCase.category} icon`} 
        width={100} 
        height={100} 
        className='w-20 h-20 mb-4 object-contain'
      />
      <div className="mt-6">
        <span 
          className="text-xs font-bold text-gray-500 tracking-wider uppercase relative inline-block
                     after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-green-500 
                     after:bottom-[-2px] after:left-0 group-hover:after:w-full 
                     after:transition-all after:duration-300"
        >
          {useCase.category}
        </span>
        <h3 className="mt-2 text-xl font-bold text-gray-800">{useCase.title}</h3>
        <p className="mt-2 text-gray-600">{useCase.description}</p>
      </div>
    </Link>
  );
}