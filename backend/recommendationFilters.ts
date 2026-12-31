import type { ProductPackaging } from "../src/data/products";

export function getRequestedPackaging(
  message: string
): ProductPackaging | undefined {
  const text = message.toLowerCase();

  const patterns: [ProductPackaging, RegExp][] = [
    ["can", /\b(?:una lattina|a can|eine dose|une boite|une boîte)\b/u],
    ["bottle", /\b(?:una bottiglia|a bottle|eine flasche|une bouteille)\b/u],
  ];

  const matches = patterns.filter(([, pattern]) =>
    pattern.test(text)
  );

  return matches.length === 1 ? matches[0][0] : undefined;
}

export function getRequestedBudget(
  message: string
): number | undefined {
  const match = message.match(
    /\bbudget(?:\s+(?:massimo|maximum|max))?(?:\s+(?:di|of|de|von))?\s+(\d+(?:[.,]\d{1,2})?)\s*(?:euro\b|eur\b|€)/i
  );

  if (!match) return undefined;

  const amount = Number(match[1].replace(",", "."));
  const cents = Math.round(amount * 100);

  return Number.isSafeInteger(cents) && cents >= 0
    ? cents
    : undefined;
}