/**
 * Shared image helper. Imagery uses Unsplash URLs so the build has no local
 * binary assets. Swap these for TerraMove's own trip photos when ready.
 */
export const img = (id: string, w = 800, h = 600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
