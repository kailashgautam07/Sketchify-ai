
export interface ImageState {
  original: string | null;
  sketched: string | null;
  loading: boolean;
  error: string | null;
}

export type SketchStyle = 'pencil' | 'charcoal' | 'fine-art' | 'architectural' | 'notebook-mockup';

export interface StyleOption {
  id: SketchStyle;
  name: string;
  description: string;
  icon: string;
}
