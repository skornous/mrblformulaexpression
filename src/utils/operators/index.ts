import and from "./and";
import eq from "./eq";
import gtEq from "./gtEq";
import neq from "./neq";
import isCloseMatch from "./isCloseMatch";
import or from "./or";

export type InputDataType = number | string | boolean;

type ArgTypeValidator<ArgType extends InputDataType> = (data: unknown) => data is ArgType;
type ComplexArgTypeValidator<ArgType extends InputDataType> = ArgTypeValidator<ArgType>[];

export type Operator<Arg1 extends InputDataType, Arg2 extends InputDataType> = {
  id: string;
  label: string;
  argsValidators: [ComplexArgTypeValidator<Arg1>, ComplexArgTypeValidator<Arg2>];
  exec: (a: Arg1, b: Arg2) => boolean;
}

export const operators = [
  and,
  eq,
  gtEq,
  neq,
  isCloseMatch,
  or,
];