const DEFAULT_TAG = "testsite0af-20";

export function getAssociatesTag(): string {
  return (
    process.env.AMAZON_ASSOCIATES_TAG?.trim() ||
    process.env.NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG?.trim() ||
    DEFAULT_TAG
  );
}

export function amazonProductUrl(asin: string): string {
  const tag = getAssociatesTag();
  return `https://www.amazon.com/dp/${asin}?tag=${encodeURIComponent(tag)}`;
}