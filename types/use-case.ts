/*
  Card for site have different shape been the case most the type are optional
*/
export type CardItem = {
  iconUrl?: string;
  title: string;
  subtitle?: string; 
  beta?: string;
  description?: string;
  href?: string;  
  target?: boolean | false; 
};
