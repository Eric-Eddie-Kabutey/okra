export type NavLink =
  | {
      title: string;
      href: string;
      sublinks?: never;
    }
  | {
      title: string;
      sublinks: {
        title: string;
        url: string;
        icon?: string;
      }[];
      href?: never;
    };


// Define shape for trusted by image
export type LogoData = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

// types/product.ts

export type CoreProduct = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  cta: {
    text: string;
    url: string;
  };
  worksWith: string;
  logos: LogoData[];
  image: {
    src: string;
    width: number;
    height: number;
  };
  // The decorative shape behind the image
  bgSVG: {
    src: string;
    alt: string;
  };
};

// types/use-case.ts
export type UseCase = {
  id: string;
  iconSrc: string;
  category: string;
  title: React.ReactNode | string;
  description: string;
  href: string;
};