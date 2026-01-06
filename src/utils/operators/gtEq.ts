import type { Operator } from ".";
import { isNumber } from "../data/validators";

export default {
  id: 'gt_eq',
  label: ">=",
  argsValidators: [
    [isNumber],
    [isNumber],
  ],
  exec: (a, b) => {
    return a >= b;
  }
} as Operator<number, number>;

