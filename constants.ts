import type { ContentType, Tone } from './types';

export const CONTENT_TYPES: ContentType[] = [
  { value: 'blog', label: 'Blog Post', prompt: 'Write a blog post about' },
  { value: 'email', label: 'Email', prompt: 'Write an email about' },
  { value: 'social', label: 'Social Media Post', prompt: 'Write a social media post about' },
  { value: 'poem', label: 'Poem', prompt: 'Write a poem about' },
  { value: 'ad', label: 'Ad Copy', prompt: 'Write ad copy for' },
  { value: 'image', label: 'Image Edit', prompt: 'Edit the image to' },
];

export const TONES: Tone[] = [
  { value: 'professional', label: 'Professional', prompt: 'in a professional tone.' },
  { value: 'casual', label: 'Casual', prompt: 'in a casual tone.' },
  { value: 'witty', label: 'Witty', prompt: 'in a witty and humorous tone.' },
  { value: 'formal', label: 'Formal', prompt: 'in a formal tone.' },
  { value: 'persuasive', label: 'Persuasive', prompt: 'in a persuasive tone.' },
];
