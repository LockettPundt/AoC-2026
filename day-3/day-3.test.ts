import test, { describe } from "node:test";
import { strictEqual } from "node:assert";
import { splitByNewLine } from "../utils/utils.ts";
import { foggyForest } from "./day-3.ts";

describe("Day 3", () => { 
  const data = splitByNewLine("day-3/data.txt");
  test("Part One", () => {
    strictEqual(foggyForest(data), 298);
  });
});