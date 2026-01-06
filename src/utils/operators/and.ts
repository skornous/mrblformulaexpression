import type { Operator } from ".";
import { isBoolean } from "../data/validators";

export default {
  id: 'and',
  label: "AND",
  argsValidators: [
    [isBoolean],
    [isBoolean],
  ],
  exec: (a, b) => {
    return a && b;
  }
} as Operator<boolean, boolean>;