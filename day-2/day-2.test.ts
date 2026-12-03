import test, { describe } from "node:test";
import { strictEqual } from "node:assert";
import { splitByNewLine } from "../utils/utils.ts";
import { fulminatingFarmland } from "./day-2.ts";

describe("Day 2", () => { 
  const data = splitByNewLine("day-2/data.txt")[0];
  test("Part One", () => {
    strictEqual(fulminatingFarmland(data), 3568);
  });

  test("Part Two", () => {
    strictEqual(fulminatingFarmland(data, true), 5845);
  });
});