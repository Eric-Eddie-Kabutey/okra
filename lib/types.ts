export type NavLink =
  | {
      title: string;
      href: string;
      sublinks?: never;
    }
  | {
      title: string;
      sublinks: string[];
      href?: never;
    };