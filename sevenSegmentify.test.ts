import sevenSegmentify from "./sevenSegmentify";
import { describe, it, expect } from "vitest";

describe("sevenSegmentify", () => {
  it("should work on 08:56", () => {
    expect(sevenSegmentify("08:56")).toBe(
      `
    _     _  _ 
   |_| . |_ |_ 
   |_| .  _||_|`.slice(1),
    );
  });

  it("should work on 21:49", () => {
    expect(sevenSegmentify("21:49")).toBe(
      `
 _           _ 
 _|  | . |_||_|
|_   | .   | _|`.slice(1),
    );
  });

  it("should work on 07:00", () => {
    expect(sevenSegmentify("07:00")).toBe(
      `
    _     _  _ 
     | . | || |
     | . |_||_|`.slice(1),
    );
  });

  it("should work on 06:03", () => {
    expect(sevenSegmentify("06:03")).toBe(
      `
    _     _  _ 
   |_  . | | _|
   |_| . |_| _|`.slice(1),
    );
  });

  it("should work on 00:00", () => {
    expect(sevenSegmentify("00:00")).toBe(
      `
    _     _  _ 
   | | . | || |
   |_| . |_||_|`.slice(1),
    );
  });

  it("should work on 10:59", () => {
    expect(sevenSegmentify("10:59")).toBe(
      `
    _     _  _ 
  || | . |_ |_|
  ||_| .  _| _|`.slice(1),
    );
  });
});
