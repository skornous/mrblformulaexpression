import type { InputDataType } from "../../utils/operators";
import { operators } from "../../utils/operators";

type Props = {
  typeConstraints: InputDataType[];
};
export const OperatorPicker = ({ typeConstraints }: Props) => {
  const allowedOperators =
    typeConstraints.length > 0
      ? // keep only operators where left input validators pass for all type constraints
        operators.filter(({ argsValidators }) => {
          const leftValidators = argsValidators[0];
          return leftValidators.some((validator) => {
            const isValidForAllTypes = typeConstraints.every((type) => {
              return validator(type);
            });
            return isValidForAllTypes;
          });
        })
      : operators;

  return (
    <select>
      {allowedOperators.map((op) => (
        <>
          <option
            key={op.id}
            value={op.id}
          >
            {op.label}
          </option>
        </>
      ))}
    </select>
  );
};
