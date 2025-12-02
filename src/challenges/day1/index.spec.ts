import { Dial, DirectInstruction as d } from ".";

test("no-op 0 clicks", () => {
  let dial = new Dial();
  dial.applyInstruction(d.fromDisplacement(0));
  expect(dial.getClicks()).toBe(0);
});

test("3 clicks left", () => {
  let dial = new Dial();
  dial.applyInstruction(d.fromDisplacement(-300));
  expect(dial.getClicks()).toBe(3);
});

test("3 clicks right", () => {
  let dial = new Dial();
  dial.applyInstruction(d.fromDisplacement(300));
  expect(dial.getClicks()).toBe(3);
});

test("2 clicks left from zero", () => {
  let dial = new Dial();
  dial.applyInstruction(d.fromDisplacement(-50));
  expect(dial.getLocation()).toBe(0);
  expect(dial.getClicks()).toBe(1);
  dial.applyInstruction(d.fromDisplacement(-100));
  expect(dial.getLocation()).toBe(0);
  expect(dial.getClicks()).toBe(2);
});

test("2 clicks right from zero", () => {
  let dial = new Dial();
  dial.applyInstruction(d.fromDisplacement(50));
  expect(dial.getClicks()).toBe(1);
  dial.applyInstruction(d.fromDisplacement(100));
  expect(dial.getClicks()).toBe(2);
  expect(dial.getLocation()).toBe(0);
});

test("lots of clicks left from 0", () => {
  let dial = new Dial();
  dial.applyInstruction(d.fromDisplacement(-50));
  expect(dial.getClicks()).toBe(1);
  dial.applyInstruction(d.fromDisplacement(-903));
  expect(dial.getClicks()).toBe(10);
});

test("small amount of clicks left from 0", () => {
  let dial = new Dial();
  dial.applyInstruction(d.fromDisplacement(-50));
  expect(dial.getClicks()).toBe(1);
  dial.applyInstruction(d.fromDisplacement(-50));
  expect(dial.getLocation()).toBe(50);
  expect(dial.getClicks()).toBe(1);
});
