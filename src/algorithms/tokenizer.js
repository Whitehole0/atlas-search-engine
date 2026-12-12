export function tokenize(text) {
  if (typeof text !== "string") {
    throw new TypeError("The text must be string");
  }

  const normalizeText = text.normalize("NFKC");

  const lowerText = normalizeText.toLowerCase();

  const tokens = lowerText.match(/[\p{L}\p{N}]+/gu);

  return tokens ?? [];
}
