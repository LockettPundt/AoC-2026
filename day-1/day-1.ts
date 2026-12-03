export const dustyShed = (
  input: string[],
): { mostCommon: number; leastCommon: number } => {
  const hash: Map<string, number> = new Map();
  input.forEach((id) => {
    const count = hash.get(id) ?? 0;
    hash.set(id, count + 1);
  });

  const sortedEntries = [...hash].toSorted((a, b) => b[1] - a[1]);
  const mostCommon = sortedEntries.slice(0, 3).reduce((product, [id]) => {
    return product * Number(id);
  }, 1);
  const leastCommon = sortedEntries
    .slice(sortedEntries.length - 3)
    .reduce((product, [id]) => {
      return product * Number(id);
    }, 1);

  return {
    mostCommon,
    leastCommon,
  };
};
