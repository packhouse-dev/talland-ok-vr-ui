import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';

export interface SurgicalItem {
  id: number;
  name: string;
  imageId: string;
}

export const SURGICAL_ITEMS: SurgicalItem[] = [
  { id: 1, name: 'Sterile Gauze Pads 4x4', imageId: 'sterile-gauze' },
  { id: 2, name: 'Surgical Scalpel Handle #3', imageId: 'scalpel-handle' },
  { id: 3, name: 'Mayo Scissors', imageId: 'mayo-scissors' },
  { id: 4, name: 'Iodine Prep Solution', imageId: 'iodine-solution' },
  { id: 5, name: 'Disposable Gloves', imageId: 'disposable-gloves' },
  { id: 6, name: 'Sterile Drapes', imageId: 'sterile-drapes' },
  { id: 7, name: 'Suture Kit', imageId: 'suture-kit' },
  { id: 8, name: 'Forceps', imageId: 'forceps' },
  { id: 9, name: 'Saline Solution', imageId: 'saline-solution' },
  { id: 10, name: 'Surgical Gown', imageId: 'surgical-gown' },
  { id: 11, name: 'Face Mask with Shield', imageId: 'face-mask' },
];

export function getImage(id: string): ImagePlaceholder | undefined {
    return PlaceHolderImages.find(img => img.id === id);
}
