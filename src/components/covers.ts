// Local delivery sizes for the featured and first-row CloudFront originals.
const optimized = new Set([
  'yarra-and-co', 'shaina', 'uppercup-website-design', 'fischer-storage-range-catalogue',
  'property-council-australia', 'click-and-dry',
]);

export function coverFor(project: { slug: string; imageUrl: string }) {
  return optimized.has(project.slug) ? `/covers/${project.slug}.webp` : project.imageUrl;
}
