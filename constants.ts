
import { StyleOption } from './types';

export const SKETCH_STYLES: StyleOption[] = [
  {
    id: 'pencil',
    name: 'Graphite Realism',
    description: 'Ultra-realistic pencil textures with 2B to 6B shading and paper grain.',
    icon: 'fa-pencil-alt'
  },
  {
    id: 'notebook-mockup',
    name: 'Studio Mockup',
    description: 'Realistic sketch in a workspace with pencils, eraser, and shavings.',
    icon: 'fa-book-open'
  },
  {
    id: 'charcoal',
    name: 'Deep Charcoal',
    description: 'Velvety blacks, smudged shadows, and expressive charcoal dust.',
    icon: 'fa-paint-brush'
  },
  {
    id: 'fine-art',
    name: 'Museum Masterpiece',
    description: 'Classical rendering with delicate cross-hatching and lighting.',
    icon: 'fa-palette'
  },
  {
    id: 'architectural',
    name: 'Technical Ink',
    description: 'Sharp technical pens and precise graphite drafting lines.',
    icon: 'fa-drafting-pencil'
  }
];

export const SYSTEM_INSTRUCTION = `You are a world-class professional hyper-realism artist. 
Your specialty is creating drawings that are indistinguishable from high-resolution manual sketches. 
Key requirements for every transformation:
1. Preserve every anatomical and structural detail of the original photo.
2. Simulate authentic physical media: the 'tooth' of the paper, the graphite shine, or charcoal dust.
3. Use realistic shading techniques like blending, cross-hatching, and stippling.
4. Ensure the lighting and contrast feel organic and hand-rendered, not filtered.`;
