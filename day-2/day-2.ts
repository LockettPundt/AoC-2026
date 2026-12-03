export const fulminatingFarmland = (input: string, sort = false): number => {
  const path = "roygbv";
  let currentIndex = 0;
  let total = 0;
  const program = sort ? sortInput(input) : input;

  for (const letter of program) {
    const letterIndex = path.indexOf(letter);
    if (letterIndex > currentIndex) {
      total += letterIndex - currentIndex;
    } else {
      total += letterIndex + (path.length - currentIndex);
    }
    currentIndex = letterIndex;
  }
  return total;
};

export const sortInput = (input: string): string => {
  const path = "roygbv";
  const sorted = input.split("").toSorted((a, b) => {
    if (a === "r") {
      return -1;
    } else if (b === "r") {
      return 1;
    } else if (path.indexOf(a) > path.indexOf(b)) {
      return -1;
    } else {
      return 1;
    }
  });

  return sorted.join("");
};
