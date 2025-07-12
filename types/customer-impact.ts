export type ImpactStat = {
  id: number;
  value: React.ReactNode; // Using ReactNode for flexibility (e.g., text with an arrow)
  description: string;
};