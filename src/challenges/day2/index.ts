import * as fs from "fs";

const input = fs.readFileSync(
  `${__dirname.replace("dist/", "src/")}/input.txt`,
  "utf8",
);

export class ProductIdRange {
  min: number;
  max: number;

  constructor(min: number, max: number) {
    this.min = min;
    this.max = max;
  }

  getProductIds() {
    return [...Array(1 + this.max - this.min).keys()].map((v) => this.min + v);
  }

  static fromInput(input: string): ProductIdRange {
    return new ProductIdRange(
      Number(input.split("-")[0]),
      Number(input.split("-")[1]),
    );
  }

  getInvalidProductIds(): number[] {
    const invalidProductIds: number[] = [];
    for (const productId of this.getProductIds()) {
      const productIdString = productId.toString();
      if (productIdString.length % 2 == 0) {
        if (
          productIdString.substring(0, productIdString.length / 2) ==
          productIdString.substring(productIdString.length / 2)
        ) {
          invalidProductIds.push(productId);
        }
      }
    }
    return invalidProductIds;
  }

  getInvalidProductIdsPart2(): number[] {
    const invalidProductIds: number[] = [];
    for (const productId of this.getProductIds()) {
      const productIdString = productId.toString();
      for (let l = 1; l <= productIdString.length / 2; l += 1) {
        const slice = Array(Math.ceil(productIdString.length / l + 1)).join(
          productIdString.substring(0, l),
        );
        if (productIdString == slice) {
          invalidProductIds.push(productId);
          break;
        }
      }
    }
    return invalidProductIds;
  }
}

export function part1() {
  let invalidProductIds: number[] = [];

  const ranges = input.split(",").map((x) => {
    return ProductIdRange.fromInput(x);
  });

  for (const range of ranges) {
    invalidProductIds = [...invalidProductIds, ...range.getInvalidProductIds()];
  }
  return invalidProductIds.reduce((x, y) => {
    return x + y;
  });
}

export function part2() {
  let invalidProductIds: number[] = [];

  const ranges = input.split(",").map((x) => {
    return ProductIdRange.fromInput(x);
  });

  for (const range of ranges) {
    invalidProductIds = [
      ...invalidProductIds,
      ...range.getInvalidProductIdsPart2(),
    ];
  }
  return invalidProductIds.reduce((x, y) => {
    return x + y;
  });
}
