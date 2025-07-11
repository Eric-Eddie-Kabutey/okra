export type ResourcesItem = {
  id: number;
  imageUrl: string;
  bgColor?: string; // Optional background color for the image container
    title: string;
    description?: string; // Optional description 
    articleUrl?: string; // Optional description 
    decorated?: boolean | false; // a flag to to determine whether an svg is underneath a svg
};