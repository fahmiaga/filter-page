export async function regionLoader() {
  const response = await fetch('/data/indonesia_regions.json');
  if (!response.ok) {
    throw new Error('Failed to load region data');
  }
  return response.json();
}
