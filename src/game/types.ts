export type CategoryId =
  | 'geography'
  | 'history'
  | 'science'
  | 'sports'
  | 'culture';

export type GameMode = 'list' | 'prompt';
export type VisualMode = 'none' | 'map' | 'image' | 'solar' | 'periodic' | 'anatomy';

export type GameItem = {
  id: string;
  prompt: string;
  answer: string;
  aliases?: string[];
  detail?: string;
  imageUrl?: string;
  science?: {
    x?: number;
    y?: number;
    radius?: number;
    color?: string;
    symbol?: string;
    atomicNumber?: number;
    group?: number;
    period?: number;
    category?: string;
    diagram?: 'muscles' | 'skeleton';
  };
  map?: {
    x?: number;
    y?: number;
    lat?: number;
    lon?: number;
    countryCode?: string;
    featureName?: string;
    numericCode?: string;
    scope?: 'world' | 'us';
    point?: boolean;
    regions?: string[];
    label?: string;
    labelDx?: number;
    labelDy?: number;
    labelPriority?: number;
    small?: boolean;
  };
};

export type GameDefinition = {
  id: string;
  title: string;
  category: CategoryId;
  subcategory: string;
  collection: string;
  mode: GameMode;
  visual: VisualMode;
  description: string;
  promptLabel: string;
  answerLabel: string;
  inputPlaceholder: string;
  secondsPerItem: number;
  items: GameItem[];
  variantLabel?: string;
  variants?: Array<{
    id: string;
    name: string;
    items: GameItem[];
  }>;
  clickReverse?: boolean;
  reverse?: {
    title: string;
    description: string;
    promptLabel: string;
    answerLabel: string;
    inputPlaceholder: string;
    items: GameItem[];
  };
};

export type CategoryDefinition = {
  id: CategoryId;
  name: string;
  blurb: string;
};
