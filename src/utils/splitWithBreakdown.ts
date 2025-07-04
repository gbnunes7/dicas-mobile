export function splitByDotWithBreak(text: string): string[] {
  return text
    .split(".")
    .map((str) => str.trim())
    .filter((str) => str.length > 0)
    .map((str) => `${str}.`);
}
