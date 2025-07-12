// --- 1. Type Definitions for Reusability ---

type JobRole = {
  id: string;
  title: string;
  location: string;
  applyUrl: string;
};

type OpenRolesSectionProps = {
  tagline: string;
  title: string;
  roles: JobRole[];
};

// --- 2. Helper Icon Component ---
const ArrowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7" />
    </svg>
);


// --- 3. Reusable Job Role Item Component ---

const JobRoleItem = ({ title, location, applyUrl }: Omit<JobRole, 'id'>) => (
  <div className="flex justify-between items-center py-6 border-b border-gray-200">
    <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
    <div className="flex items-center gap-6 sm:gap-12">
      <span className="text-slate-500 hidden sm:block">{location}</span>
      <a
        href={applyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 font-semibold text-emerald-600"
      >
        Apply
        <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            <ArrowIcon />
        </span>
      </a>
    </div>
  </div>
);


// --- 4. Main "Open Roles" Section Component ---

export const OpenRolesSection = ({
  tagline,
  title,
  roles,
}: OpenRolesSectionProps) => {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto max-w-4xl px-4">
        
        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-2">
            {tagline}
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800">
            {title}
          </h2>
        </div>

        {/* Roles List */}
        <div>
          {roles.length > 0 ? (
            <div className="border-t border-gray-200">
              {roles.map((role) => (
                <JobRoleItem key={role.id} {...role} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 border-t border-b border-gray-200">
              <p className="text-slate-500">No open positions at the moment. Please check back later!</p>
            </div>
          )}
        </div>
        
      </div>
    </section>
  );
};


// --- 5. Demo Implementation ---

const openRolesData: JobRole[] = [
  { id: '1', title: 'Senior Frontend Engineer', location: 'Remote', applyUrl: '#' },
  { id: '2', title: 'Product Manager, APIs', location: 'Lagos, NG', applyUrl: '#' },
  { id: '3', title: 'Head of Marketing', location: 'Remote', applyUrl: '#' },
  { id: '4', title: 'Dream Job', location: 'Remote', applyUrl: '#' },
];

export const OpenRolesDemo = () => (
  <OpenRolesSection
    tagline="WE'RE HIRING"
    title="Find your role"
    roles={openRolesData}
  />
);