// --- Definitions for Bank ---

export type Country = 'Nigeria' | 'South Africa' | 'Kenya';

export type Bank = {
  id: string; // Using ID for unique keys
  name: string;
  iconUrl: string;
  country: Country;
  type: 'popular' | 'coverage';
  products: string[];
  connectMethods: string[];
  accountSupported: string[];
};