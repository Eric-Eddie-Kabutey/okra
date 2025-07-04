// components/ui/trusted-logos.tsx
// In a real app, these would be proper SVG components or Next/Image components

const Logo = ({ name }: { name: string }) => (
    <div className="h-6 text-gray-500 font-bold text-lg grayscale hover:grayscale-0 transition-all filter">
      {name}
    </div>
  );
  
  export const DLocalLogo = () => <Logo name="d.local" />;
  export const FoodcourtLogo = () => <Logo name="FOODCOURT" />;
  export const FairMoneyLogo = () => <Logo name="FairMoney" />;
  export const InterswitchLogo = () => <Logo name="Interswitch" />;
  export const YmbaLogo = () => <Logo name="ymba" />;
  export const PagaLogo = () => <Logo name="paga" />;