
import { CARD_SIZES, type CardSize, type LayoutItem } from '@/hooks/use-draggable-layout';

// Helper function to create a new card with standardized sizing
export function createCard(
  id: string,
  component: LayoutItem['component'],
  title: string,
  sizeKey: keyof typeof CARD_SIZES = 'medium'
): LayoutItem {
  return {
    id,
    component,
    title,
    size: CARD_SIZES[sizeKey],
  };
}

// Helper function to create a card with custom size
export function createCustomCard(
  id: string,
  component: LayoutItem['component'],
  title: string,
  cols: number,
  rows: number
): LayoutItem {
  return {
    id,
    component,
    title,
    size: { cols, rows },
  };
}

// Available card size presets for easy reference
export const availableCardSizes = {
  small: 'Small (1x3) - Compact card for simple widgets',
  medium: 'Medium (1x4) - Standard card size',
  large: 'Large (2x4) - Wide card for content requiring more horizontal space',
  tall: 'Tall (1x6) - Tall card for vertical content',
  extraTall: 'Extra Tall (1x8) - Very tall card for extensive vertical content',
  wide: 'Wide (3x3) - Full width short card for horizontal layouts',
  hero: 'Hero (2x6) - Large feature card for prominent content',
} as const;

// Grid configuration constants
export const GRID_CONFIG = {
  columns: 3,
  rowHeight: 80, // in pixels
  gap: 12, // in pixels (gap-3 = 12px)
} as const;
