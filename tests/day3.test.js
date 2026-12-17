const assert = require("node:assert");
const { describe, it } = require("node:test");
const { minimumStepsPoint } = require("../day3/problem2");
const {
  visitedPoints,
  manHattanDistanceFromOrigin,
  closestIntersectionPoint,
  parse,
} = require("../day3/problem1");

const another = require("../day3/problem1_another_approach");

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
    const wire1 = `R75,D30,R83,U83,L12,D49,R71,U7,L72`;
    const wire2 = `U62,R66,U55,R34,D71,R55,D58,R83`;

    const actual = closestIntersectionPoint(parse(wire1), parse(wire2));
    const expected = 159;

    assert.strictEqual(actual, expected);
  });

  it("should return 135 as the closest distance", () => {
    const wire1 = `R98,U47,R26,D63,R33,U87,L62,D20,R33,U53,R51`;
    const wire2 = `U98,R91,D20,R16,D67,R40,U7,R15,U6,R7`;

    const actual = closestIntersectionPoint(parse(wire1), parse(wire2));
    const expected = 135;

    assert.strictEqual(actual, expected);
  });
});

describe("Closest Distance from central by second approach", () => {
  it("should return 159 as the closest distance", () => {
    const wire1 = `R75,D30,R83,U83,L12,D49,R71,U7,L72`;
    const wire2 = `U62,R66,U55,R34,D71,R55,D58,R83`;

    const actual = another.closestIntersectionPoint(parse(wire1), parse(wire2));
    const expected = 159;

    assert.strictEqual(actual, expected);
  });

  it("should return 135 as the closest distance", () => {
    const wire1 = `R98,U47,R26,D63,R33,U87,L62,D20,R33,U53,R51`;
    const wire2 = `U98,R91,D20,R16,D67,R40,U7,R15,U6,R7`;

    const actual = another.closestIntersectionPoint(parse(wire1), parse(wire2));
    const expected = 135;

    assert.strictEqual(actual, expected);
  });
});

describe("Minimum No of steps  from central", () => {
  it("should return 610 as the closest distance", () => {
    const wire1 = `R75,D30,R83,U83,L12,D49,R71,U7,L72`;
    const wire2 = `U62,R66,U55,R34,D71,R55,D58,R83`;

    const actual = minimumStepsPoint(parse(wire1), parse(wire2));
    const expected = 610;

    assert.strictEqual(actual, expected);
  });

  it("should return 135 as the closest distance", () => {
    const wire1 = `R98,U47,R26,D63,R33,U87,L62,D20,R33,U53,R51`;
    const wire2 = `U98,R91,D20,R16,D67,R40,U7,R15,U6,R7`;

    const actual = minimumStepsPoint(parse(wire1), parse(wire2));
    const expected = 410;

    assert.strictEqual(actual, expected);
  });
});
