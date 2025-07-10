export type DemoItem = {
  title: string;
  description: string;
  icons: string[]; // URLs for the icons
  isComingSoon?: boolean;
};

export type CountryDemo = {
  name: string;
  flagUrl: string;
  demos: DemoItem[];
};