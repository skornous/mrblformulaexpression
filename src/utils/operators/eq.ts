import type { Operator } from ".";
import { isNumber, isString } from "../data/validators";

export default {
  id: 'eq',
  label: "=",
  argsValidators: [
    [isString, isNumber],
    [isString, isNumber],
  ],
  exec: (a, b) => {
    return a === b;
  }
} as Operator<string | number, string | number>;