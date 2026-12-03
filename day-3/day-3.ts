export const foggyForest = (input: string[]): number => {
  let total = 0;

  for (let i = 0; i < input.length; i++) {
    const row = input[i];

    for (let j = 0; j < row.length; j++) {
      const current = row[j];
      if (current === "#") {
        total += getNumSquares(i, j, input);
      }
    }
  }

  return total;
};

const getNumSquares = (
  rowIndex: number,
  columnIndex: number,
  grid: string[],
): number => {
  let total = 0;
  let j = rowIndex + 1;

  for (let i = columnIndex + 1; i < grid[rowIndex].length; i++) {
    const result =
      (grid[rowIndex]?.[columnIndex] ?? "") +
      (grid[rowIndex]?.[i] ?? "") +
      (grid[j]?.[columnIndex] ?? "") +
      (grid[j]?.[i] ?? "");

    if (result === "####") {
      total++;
    }
    j++;
  }

  return total;
};
