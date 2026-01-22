import { assert, config } from "chai";
import { findSnakeOnGrid } from "./findSnakeOnGrid";
import { describe, it } from "vitest";
config.truncateThreshold = 0;

describe("findSnakeOnGrid", () => {
  describe("basic tests", () => {
    it("should work on a snake with just a head", () => {
      const grid = ["   ", " h ", "   "];
      const expected = [[1, 1]];
      assert.deepEqual(findSnakeOnGrid(grid), expected);
    });

    it("should work on a snake with a head and one tail segment", () => {
      const grid = ["   ", " h<", "   "];
      const expected = [
        [1, 1],
        [2, 1],
      ];
      assert.deepEqual(findSnakeOnGrid(grid), expected);
    });

    it("should work on a snake with a head and two tail segments", () => {
      const grid = ["   ", " h<", "  ^"];
      const expected = [
        [1, 1],
        [2, 1],
        [2, 2],
      ];
      assert.deepEqual(findSnakeOnGrid(grid), expected);
    });

    it("should work on a snake with a head and three tail segments", () => {
      const grid = ["   ", " h<", " >^"];
      const expected = [
        [1, 1],
        [2, 1],
        [2, 2],
        [1, 2],
      ];
      assert.deepEqual(findSnakeOnGrid(grid), expected);
    });

    it("should work on a snake that encircles the head", () => {
      const grid = ["v<<", "vh<", ">>^"];
      const expected = [
        [1, 1],
        [2, 1],
        [2, 2],
        [1, 2],
        [0, 2],
        [0, 1],
        [0, 0],
        [1, 0],
        [2, 0],
      ];
      assert.deepEqual(findSnakeOnGrid(grid), expected);
    });

    it("should work on a snake that encircles the head counterclockwise", () => {
      const grid = [">>v", "^h<", "^<<"];
      const expected = [
        [1, 1],
        [2, 1],
        [2, 0],
        [1, 0],
        [0, 0],
        [0, 1],
        [0, 2],
        [1, 2],
        [2, 2],
      ];
      assert.deepEqual(findSnakeOnGrid(grid), expected);
    });

    it("should work on a slightly complex snake", () => {
      const grid = [" >>h   ", " ^   v ", " ^<<<< "];
      const expected = [
        [3, 0],
        [2, 0],
        [1, 0],
        [1, 1],
        [1, 2],
        [2, 2],
        [3, 2],
        [4, 2],
        [5, 2],
        [5, 1],
      ];
      assert.deepEqual(findSnakeOnGrid(grid), expected);
    });

    it("should work on a more complex snake", () => {
      const grid = [
        "           ",
        " >>v  >>>h ",
        " ^ >>>^ v  ",
        " ^<<<<<<<  ",
        "           ",
      ];
      const expected = [
        [9, 1],
        [8, 1],
        [7, 1],
        [6, 1],
        [6, 2],
        [5, 2],
        [4, 2],
        [3, 2],
        [3, 1],
        [2, 1],
        [1, 1],
        [1, 2],
        [1, 3],
        [2, 3],
        [3, 3],
        [4, 3],
        [5, 3],
        [6, 3],
        [7, 3],
        [8, 3],
        [8, 2],
      ];
      assert.deepEqual(findSnakeOnGrid(grid), expected);
    });
  });
});
