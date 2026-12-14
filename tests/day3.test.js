const assert = require("node:assert");
const { describe, it } = require("node:test");
const {
  visitedPoints,
  manHattanDistanceFromOrigin,
  closestIntersectionPoint,
} = require("../day3");

describe("Visited points", () => {
  it("should return the visited points of the given wire with instructions", () => {
    const wire = ["R2", "L2"];
    const actual = visitedPoints(wire);

    const expected = [
      { x: 0, y: 0 },
      { x: 2, y: 0 },
      { x: 0, y: 0 },
    ];

    assert.deepStrictEqual(actual, expected);
  });
});

describe("Manhattan Distance", () => {
  it("should return 6 as the distance", () => {
    const actual = manHattanDistanceFromOrigin({ x: 3, y: 3 });
    const expected = 6;

    assert.strictEqual(actual, expected);
  });
});

describe("Closest Distance from central", () => {
  it("should return 159 as the closest distance", () => {
    const wire1 = [
      "R75",
      "D30",
      "R83",
      "U83",
      "L12",
      "D49",
      "R71",
      "U7",
      "L72",
    ];
    const wire2 = ["U62", "R66", "U55", "R34", "D71", "R55", "D58", "R83"];

    const actual = closestIntersectionPoint(wire1, wire2);
    const expected = 159;

    assert.strictEqual(actual, expected);
  });
});
