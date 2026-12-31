export type StoryImage = {
  url: string;
  alt: string;
  hotspot?: { x: number; y: number };
};

export type StoryRoom = {
  title: string;
  label?: string;
  description?: string;
  image: StoryImage;
};

export type StorySection = StoryRoom & {
  _key: string;
  layout: 'staggered' | 'full' | 'pair';
  secondaryImage?: StoryImage;
};

export type ProjectStory = {
  category?: string;
  location?: string;
  year?: string;
  introduction?: string;
  heroImage?: StoryImage;
  transition?: { before: StoryRoom; after: StoryRoom };
  sections?: StorySection[];
};
