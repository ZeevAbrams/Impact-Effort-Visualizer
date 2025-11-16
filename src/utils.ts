/**
 * Clamps a number between min and max values
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Validates and clamps input to 1-10 range, or returns null for invalid input
 */
export function validateScore(value: string | number): number | null {
  if (value === '' || value === null || value === undefined) {
    return null;
  }
  
  const num = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(num)) {
    return null;
  }
  
  return clamp(Math.round(num), 1, 10);
}

/**
 * Initializes an array of empty concepts
 */
export function initializeConcepts(count: number = 20) {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: '',
    impact: null,
    effort: null,
  }));
}

/**
 * Returns a unique color for each concept ID (1-20)
 */
export function getConceptColor(id: number): string {
  const colors = [
    '#FF6B6B', // Red
    '#4ECDC4', // Teal
    '#45B7D1', // Blue
    '#FFA07A', // Light Salmon
    '#98D8C8', // Mint
    '#F7DC6F', // Yellow
    '#BB8FCE', // Purple
    '#85C1E2', // Sky Blue
    '#F8B88B', // Peach
    '#A8E6CF', // Light Green
    '#FFD93D', // Gold
    '#6BCF7F', // Green
    '#FF8B94', // Pink
    '#95E1D3', // Aqua
    '#F38181', // Coral
    '#AA96DA', // Lavender
    '#FCBAD3', // Light Pink
    '#A8D8EA', // Powder Blue
    '#FFB6B9', // Rose
    '#C7CEEA', // Periwinkle
  ];
  
  return colors[(id - 1) % colors.length];
}

/**
 * Returns the RGB values from a hex color
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
}
