// --- 1. Prop Types (as defined in the prompt) ---
type PageHeroProps = {
  heading: string;
  description: string;
  contactSalesHref?: string;
  readDocsHref?: string;
};


// --- Reusable PageHero Component for main pages ---
export const PageHero = ({
  heading,
  description,
  contactSalesHref,
  readDocsHref,
}: PageHeroProps) => {
  return (
    <section className="bg-slate-100 py-16 sm:py-24">
          <div className="container mx-auto max-w-2xl px-4 text-center flex flex-col gap-2">              
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
          {heading}
        </h2>

        {/* Description */}
        <p className="mt-4 text-lg text-slate-600 leading-relaxed">
          {description}
        </p>

        {/* Button Group */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          {/* Primary Button (Required) */}
         {contactSalesHref && ( <a
            href={contactSalesHref}
            className="w-full sm:w-auto bg-emerald-500 text-white font-semibold py-3 px-6 rounded-lg shadow-sm hover:bg-emerald-600 transition-colors duration-300 transform hover:scale-105"
          >
            Contact sales
          </a>)}

          {/* Secondary Button (Conditionally Rendered) */}
          {readDocsHref && (
            <a
              href={readDocsHref}
              className="w-full sm:w-auto bg-white text-slate-700 font-semibold py-3 px-6 border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition-colors duration-300 transform hover:scale-105"
            >
              Read the docs
            </a>
          )}
        </div>
      </div>
    </section>
  );
};


// --- 3. Demo Implementation ---
// This shows how to use the component in an application.

// export const PageHeroDemo = () => (
//   <PageHero
//     heading="A complete suite of financial tools"
//     description="Our range of open finance tools helps businesses digitize and launch financial services."
//     contactSalesHref="#contact"
//     readDocsHref="#docs"
//   />
// );

// Example of using it without the optional link:
// export const PageHeroDemoSingleButton = () => (
//     <PageHero
//       heading="Get Started Today"
//       description="Join thousands of businesses building the future of finance."
//       contactSalesHref="#contact"
//     />
//   );