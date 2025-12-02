import { dir, error } from "console";
import * as fs from "fs";

const input = fs.readFileSync(`${process.cwd()}/src/day1/input.txt`, "utf8");

interface IInstruction {
  readonly displacement: number;
}

class InputFileInstruction {
  readonly displacement: number;
  rawInput: string;

  constructor(input: string) {
    this.rawInput = input;
    const directionChar = input[0];

    const magnitude = Number(input.substring(1));
    if (directionChar == "L") {
      this.displacement = magnitude * -1;
    } else if (directionChar == "R") {
      this.displacement = magnitude * 1;
    } else {
      throw error;
    }
  }
}

export class DirectInstruction {
  readonly displacement: number;

  constructor(displacement: number) {
    this.displacement = displacement;
  }

  static fromDisplacement(displacement: number) {
    return new DirectInstruction(displacement);
  }
}

export class Dial {
  private location: number;
  // times the dial passed or stopped at zero
  private clicks = 0;

  readonly min = 0;
  readonly max = 100;

  constructor() {
    this.location = 50;
  }

  private getRange(): number {
    return this.max - this.min;
  }

  getClicks(): number {
    return this.clicks;
  }

  getLocation(): number {
    return this.location;
  }

  applyInstruction(instruction: IInstruction): void {
    const pendingLocation = this.location + instruction.displacement;

    const pendingLocationRound =
      instruction.displacement > 0
        ? Math.floor(pendingLocation / this.getRange()) * this.getRange()
        : Math.ceil(pendingLocation / this.getRange()) * this.getRange();
    const currentLocationRound =
      instruction.displacement > 0
        ? Math.floor(this.location / this.getRange()) * this.getRange()
        : Math.ceil(this.location / this.getRange()) * this.getRange();

    // for every multiple from original location to pending location, count every time there is a multiple created
    const posClicks = Math.abs(
      (pendingLocationRound - currentLocationRound) / this.getRange(),
    );
    this.clicks += posClicks;

    /*
        if (instruction.displacement < 0) {
            if (Math.abs(instruction.displacement) <= this.getRange() && pendingLocation == this.min) {
                this.clicks += 1
            }
            else if (Math.abs(instruction.displacement) > this.getRange() && pendingLocation == this.min) {

            }
            else if (Math.abs(instruction.displacement) <= this.getRange() && pendingLocation != this.min) {
                if (this.location != this.min) {

                }

            }
            else if (Math.abs(instruction.displacement) > this.getRange() && pendingLocation != this.min) {
                this.clicks -= 1
                if (this.location != this.min) {

                this.clicks += 1
                }

            }

        }
        */

    // normalize negative numbers
    this.location =
      pendingLocation < 0
        ? ((pendingLocation % this.getRange()) + this.getRange()) %
          this.getRange()
        : pendingLocation % this.getRange();

    if (this.location < this.min || this.location >= this.max) {
      throw error;
    }
  }

  isAtLocation(location: number): boolean {
    if (this.location == location) {
      return true;
    }
    return false;
  }
}

export function part1(): number {
  const dial = new Dial();
  const instructions = input.split("\n").map((x) => {
    return new InputFileInstruction(x);
  });

  let timesAtZero = 0;

  for (const instruction of instructions) {
    dial.applyInstruction(instruction);
    if (dial.isAtLocation(0)) {
      timesAtZero += 1;
    }
  }

  return timesAtZero;
}

export function part2(): number {
  const dial = new Dial();
  const instructions = input.split("\n").map((x) => {
    return new InputFileInstruction(x);
  });

  for (const instruction of instructions) {
    console.log(
      "loc %s nxt_mv %s clicks %s",
      dial.getLocation(),
      instruction.displacement,
      dial.getClicks(),
    );
    dial.applyInstruction(instruction);
  }

  return dial.getClicks();
}
