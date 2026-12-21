// Frames used by both the preview renderer and the interactive map.
// In Web Mercator, one world spans 512 CSS pixels at zoom zero.
export const frameWidth = 1100;
export const frameHeight = (area) => (area ? 440 : 970);

export function camera(area, width, height) {
  if (!area) return { center: [0, 16], zoom: Math.log2(width / 512) };
  const pixels = Math.max(height, (width * frameHeight(area)) / frameWidth) * 0.305;
  const circumference = 40075 * Math.cos((area.center[1] * Math.PI) / 180);
  return { center: area.center, zoom: Math.log2((pixels * circumference) / (area.radiusKm * 512)) };
}
