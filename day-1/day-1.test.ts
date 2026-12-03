import test, { describe } from "node:test";
import { strictEqual } from "node:assert";
import { splitByNewLine } from "../utils/utils.ts";
import { dustyShed } from "./day-1.ts";

describe("Day 1", () => { 
  const data = splitByNewLine("day-1/data.txt");
  test("Part One", () => {
    strictEqual(dustyShed(data).mostCommon, 41573070);
  });

  test("Part Two", () => {
    strictEqual(dustyShed(data).leastCommon, 171338496);
  });
});