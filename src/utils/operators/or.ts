import type { Operator } from ".";
import { isBoolean } from "../data/validators";

export default {
  id: 'or',
  label: "OR",
  argsValidators: [
    [isBoolean],
    [isBoolean],
  ],
  exec: (a, b) => {
    return a || b;
  }
} satisfies Operator<boolean, boolean>;