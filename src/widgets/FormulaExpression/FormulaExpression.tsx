import { InputField } from "../../components/InputField/InputField";
import "./FormulaExpression.css";
import { OperatorPicker } from "../../components/OperatorPicker/OperatorPicker";
import { useState } from "react";
import { resolveDataType } from "../../utils/data/resolver";

export const FormulaExpression = () => {
  const [inputTypes, setInputTypes] = useState<string>();
  const typeConstraints = resolveDataType(inputTypes);
  const result = false;

  return (
    <div>
      <div className="formulaeContainer">
        <InputField inputChangedHandler={setInputTypes} />

        <OperatorPicker typeConstraints={typeConstraints} />
      </div>
      <div>{result.toString()}</div>
    </div>
  );
};
