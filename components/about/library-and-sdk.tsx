import Image from 'next/image';


// --- 2. Type Definitions for Reusability ---

type SdkItem = {
  id: string;
  name: string;
  iconUrl: string;
  isThirdParty?: boolean;
  href: string;
};

type LibrariesSdkSectionProps = {
  tagline: string;
  title: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  mobileSdks: SdkItem[];
  backendSdks: SdkItem[];
};

// --- 3. Reusable SDK Card Component ---

const SdkCard = ({ name, iconUrl, isThirdParty, href }: Omit<SdkItem, 'id'>) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-between p-4 bg-slate-800/60 rounded-xl border border-slate-700/50 hover:bg-slate-700/50 hover:border-slate-600 transition-all duration-300"
  >
        <div className="flex items-center gap-4">
            <Image src={iconUrl} alt={name} width={50} height={50} className="mx-auto h-12 w-12" />     
      <span className="font-semibold text-white">{name}</span>
    </div>
    {isThirdParty && (
      <span className="text-xs bg-green-200/20 text-green-300 font-semibold px-2.5 py-1 rounded-full">
        3rd Party
      </span>
    )}
  </a>
);

// --- 4. Main "Libraries & SDKs" Component ---

export const LibrariesSdkSection = ({
  tagline,
  title,
  description,
  cta,
  mobileSdks,
  backendSdks,
}: LibrariesSdkSectionProps) => {
  return (
    <section className="bg-slate-900 text-white py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Main layout: side-by-side on desktop, stacked on mobile */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          
          {/* Left Column: Text Content */}
          <div className="lg:w-1/3 text-start lg:text-left">
            <p className="text-sm font-bold uppercase tracking-wider text-indigo-300 mb-2">
              <span className="bg-indigo-500/20 px-2 py-1 rounded">{tagline}</span>
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              {title}
            </h2>
            <p className="text-slate-300 leading-relaxed mb-8">
              {description}
            </p>
            <a
              href={cta.href}
              className="inline-block bg-emerald-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-emerald-600 transition-colors shadow-lg"
            >
              {cta.label}
            </a>
          </div>

          {/* Right Column: SDK Grids */}
          <div className="lg:w-2/3 space-y-12">
            {/* Mobile SDKs */}
            <div>
              <h3 className="text-xl font-semibold text-slate-200 mb-4">Mobile SDKs</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mobileSdks.map((sdk) => <SdkCard key={sdk.id} {...sdk} />)}
              </div>
            </div>

            {/* Backend SDKs */}
            <div>
              <h3 className="text-xl font-semibold text-slate-200 mb-4">Backend SDKs</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {backendSdks.map((sdk) => <SdkCard key={sdk.id} {...sdk} />)}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// --- 5. Demo Implementation ---

const mobileSdkData: SdkItem[] = [
  { id: 'react-native', name: 'React Native', iconUrl: "/assets/icons/react.svg", href: '#' },
  { id: 'android', name: 'Android', iconUrl: "/assets/icons/android.svg", href: '#' },
  { id: 'flutter', name: 'Flutter', iconUrl: "/assets/icons/flutter.svg", href: '#' },
];

const backendSdkData: SdkItem[] = [
  { id: 'node', name: 'Node', iconUrl: "/assets/icons/node.svg", href: '#' },
  { id: 'ruby', name: 'Ruby', iconUrl: "/assets/icons/ruby.svg", href: '#' },
  { id: 'python', name: 'Python', iconUrl: "/assets/icons/python.svg", isThirdParty: true, href: '#' },
  { id: 'php', name: 'PHP', iconUrl: "/assets/icons/php.svg", isThirdParty: true, href: '#' },
];

export const LibrariesSdkSectionDemo = () => (
  <LibrariesSdkSection
    tagline="Libraries & SDKs"
    title="Launch fast with Okra developer tools"
    description="Our extensive libraries make it super easy for you to integrate with Okra with your favorite language and framework."
    cta={{ label: 'See all libraries', href: '#' }}
    mobileSdks={mobileSdkData}
    backendSdks={backendSdkData}
  />
);