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
        icon: string;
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