import type { Operator } from ".";
import { isString } from "../data/validators";

export default {
  id: 'is_close_match',
  label: "is close match",
  argsValidators: [
    [isString],
    [isString],
  ],
  // @ts-expect-error -- placeholder is not using args
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  exec: (a, b) => {
    return true; // Placeholder implementation
  }
} satisfies Operator<string, string>;