import { ProductIdRange } from ".";

function checkIfInvalidPart2(n: number): boolean {
  const p = new ProductIdRange(n, n);
  const result = p.getInvalidProductIdsPart2();
  return result.length != 0 ? true : false;
}

test("part 2 checks", () => {
  expect(checkIfInvalidPart2(12341234)).toBeTruthy();
  expect(checkIfInvalidPart2(12345678)).toBeFalsy();
});
