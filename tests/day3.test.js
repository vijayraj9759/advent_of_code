const assert = require("node:assert");
const { describe, it } = require("node:test");
const {
  directionPoints,
  visitedPoints,
  manHattanDistanceFromOrigin,
  closestIntersectionPoint,
  parse,
} = require("../day3");

describe("Direction Points", () => {
//   it("should return the next 2 coordinates in right direction ", () => {
//     const current = { x: 0, y: 0 };
//     const distance = 2;
//     const direction = { x: 1, y: 0 };

//     const actual = directionPoints(current, distance, direction);
//     const expected = [
//       { x: 1, y: 0 },
//       { x: 2, y: 0 },
//     ];

//     assert.deepStrictEqual(actual, expected);
//   });

//   it("should return the next 0 coordinates in right direction ", () => {
//     const current = { x: 0, y: 0 };
//     const direction = { x: 1, y: 0 };
//     const distance = 0;

//     const actual = directionPoints(current, distance, direction);
//     const expected = [];

//     assert.deepStrictEqual(actual, expected);
//   });

//   it("should return the next 5 coordinates in right direction ", () => {
//     const current = { x: 2, y: 2 };
//     const direction = { x: 1, y: 0 };
//     const distance = 5;

//     const actual = directionPoints(current, distance, direction);
//     const expected = [
//       { x: 3, y: 2 },
//       { x: 4, y: 2 },
//       { x: 5, y: 2 },
//       { x: 6, y: 2 },
//       { x: 7, y: 2 },
//     ];

//     assert.deepStrictEqual(actual, expected);
//   });

//   it("should return the next 2 coordinates in left direction ", () => {
//     const current = { x: 2, y: 2 };
//     const direction = { x: -1, y: 0 };
//     const distance = 2;

//     const actual = directionPoints(current, distance, direction);
//     const expected = [
//       { x: 1, y: 2 },
//       { x: 0, y: 2 },
//     ];

//     assert.deepStrictEqual(actual, expected);
//   });

//   it("should return the next 2 coordinates in up direction ", () => {
//     const current = { x: 2, y: 2 };
//     const direction = { x: 0, y: 1 };
//     const distance = 2;

//     const actual = directionPoints(current, distance, direction);
//     const expected = [
//       { x: 2, y: 3 },
//       { x: 2, y: 4 },
//     ];

//     assert.deepStrictEqual(actual, expected);
//   });

//   it("should return the next 2 coordinates in down direction ", () => {
//     const current = { x: 2, y: 2 };
//     const direction = { x: 0, y: -1 };
//     const distance = 2;

//     const actual = directionPoints(current, distance, direction);
//     const expected = [
//       { x: 2, y: 1 },
//       { x: 2, y: 0 },
//     ];

//     assert.deepStrictEqual(actual, expected);
//   });
// });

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
  // it("should return 159 as the closest distance", () => {
  //   const wire1 = [
  //     "R75",
  //     "D30",
  //     "R83",
  //     "U83",
  //     "L12",
  //     "D49",
  //     "R71",
  //     "U7",
  //     "L72",
  //   ];
  //   const wire2 = ["U62", "R66", "U55", "R34", "D71", "R55", "D58", "R83"];

  //   const actual = closestIntersectionPoint(wire1, wire2);
  //   const expected = 159;

  //   assert.strictEqual(actual, expected);
  // });

  // it("should return 135 as the closest distance", () => {
  //   const wire1 = parse(`R98,U47,R26,D63,R33,U87,L62,D20,R33,U53,R51`);
  //   const wire2 = parse(`U98,R91,D20,R16,D67,R40,U7,R15,U6,R7`);

  //   const actual = closestIntersectionPoint(wire1, wire2);
  //   const expected = 135;

  //   assert.strictEqual(actual, expected);
  // });
});
