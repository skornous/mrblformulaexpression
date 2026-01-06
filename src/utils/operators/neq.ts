import type { Operator } from ".";
import { isNumber, isString } from "../data/validators";

export default {
  id: 'neq',
  label: "!=",
  argsValidators: [
    [isString, isNumber],
    [isString, isNumber],
  ],
  exec: (a, b) => {
    return a !== b;
  }
} satisfies Operator<number | string, number | string>;